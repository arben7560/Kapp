<#
.SYNOPSIS
Build and verify a signed internalUnlock Release APK without changing .env.
.EXAMPLE
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-internal-release.ps1
.EXAMPLE
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-internal-release.ps1 -Clean
#>
[CmdletBinding()]
param([switch]$Clean)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$projectRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$startedUtc = [DateTime]::UtcNow
$runDirectory = Join-Path $projectRoot ('tmp/android-release/' + $startedUtc.ToString('yyyyMMdd-HHmmss-fff'))
New-Item -ItemType Directory -Force -Path $runDirectory | Out-Null
$logPath = Join-Path $runDirectory 'build.log'
$utf8 = New-Object Text.UTF8Encoding($false)
$internalUnlockEnvironment = [ordered]@{
    EAS_BUILD_PROFILE = 'internalUnlock'
    KAPP_BUILD_PROFILE = 'internalUnlock'
    EXPO_PUBLIC_DEV_UNLOCK_ALL = '0'
    EXPO_PUBLIC_INTERNAL_PREMIUM_ACCESS = '1'
    EXPO_PUBLIC_ENABLE_NATIVE_IAP = '0'
    EXPO_PUBLIC_REVENUECAT_STORE = 'platform'
}
$previousEnvironment = @{}
$sensitiveValues = @([Environment]::GetEnvironmentVariables('Process').GetEnumerator() |
    Where-Object { $_.Key -match '(?i)PASSWORD|TOKEN|SECRET|PRIVATE|API_KEY' -and ([string]$_.Value).Length -ge 8 } |
    ForEach-Object { [string]$_.Value })

function Write-BuildLog([string]$Message) {
    $Message = $Message -replace '\x1B\[[0-?]*[ -/]*[@-~]', ''
    foreach ($sensitiveValue in $sensitiveValues) { $Message = $Message.Replace($sensitiveValue, '[REDACTED]') }
    $Message = $Message -replace '(?i)((?:storePassword|keyPassword|password|token|secret|api[_-]?key)\s*[=:]\s*)[^\s,;]+', '$1[REDACTED]'
    [IO.File]::AppendAllText($logPath, $Message + [Environment]::NewLine, $utf8)
    Write-Host $Message
}

function Invoke-BuildCommand([string]$Executable, [string[]]$CommandArguments) {
    $resolvedCommand = Get-Command $Executable -ErrorAction Stop
    Write-BuildLog ('=> ' + [IO.Path]::GetFileName($Executable) + ' ' + ($CommandArguments -join ' '))
    # Windows PowerShell 5 represents native stderr as ErrorRecord objects.
    # Preserve the output, and decide success from the native exit code.
    $savedPreference = $ErrorActionPreference
    try {
        $ErrorActionPreference = 'Continue'
        & $resolvedCommand.Source @CommandArguments 2>&1 | ForEach-Object {
            if ($_ -is [Management.Automation.ErrorRecord]) {
                Write-BuildLog $_.Exception.Message
            } else { Write-BuildLog $_.ToString() }
        }
        $nativeExitCode = $LASTEXITCODE
    } finally { $ErrorActionPreference = $savedPreference }
    if ($nativeExitCode -ne 0) { throw "Command failed with exit code ${nativeExitCode}: $Executable" }
}

$exitCode = 1
Push-Location $projectRoot
try {
    foreach ($name in $internalUnlockEnvironment.Keys) {
        $previousEnvironment[$name] = [Environment]::GetEnvironmentVariable($name, 'Process')
        [Environment]::SetEnvironmentVariable($name, $internalUnlockEnvironment[$name], 'Process')
    }
    Write-BuildLog ('Started UTC: ' + $startedUtc.ToString('o'))
    Write-BuildLog "Profile: internalUnlock; Clean: $Clean"
    Invoke-BuildCommand 'node.exe' @('scripts/verify-internal-unlock.cjs')
    Invoke-BuildCommand 'npm.cmd' @('run', 'audit:audio')

    $gradlew = Join-Path $projectRoot 'android/gradlew.bat'
    # A single-use daemon releases Windows Lint JAR handles when the build ends.
    $gradleArguments = @('-p', (Join-Path $projectRoot 'android'), '--no-daemon', '--no-parallel', '--max-workers=1', '--console=plain', '--no-build-cache')
    if ($Clean) {
        # Older interactive Gradle builds may leave idle daemons holding Lint
        # JARs open. Refuse to stop a daemon if another build is still active.
        $statusOffset = [IO.File]::ReadAllText($logPath).Length
        Invoke-BuildCommand $gradlew @('--status', '--console=plain')
        $daemonStatus = [IO.File]::ReadAllText($logPath).Substring($statusOffset)
        if ($daemonStatus -match '(?m)^\s*\d+\s+BUSY\b') {
            throw 'Another Gradle build is active. Clean was not started.'
        }
        Invoke-BuildCommand $gradlew @('--stop', '--console=plain')
        # A separate invocation finishes all clean tasks before any build producers run.
        Invoke-BuildCommand $gradlew ($gradleArguments + @('clean'))
    }

    $apkPath = Join-Path $projectRoot 'android/app/build/outputs/apk/release/app-release.apk'
    if (Test-Path -LiteralPath $apkPath) {
        # Preserve the previous APK while forcing Gradle to produce a fresh output.
        Move-Item -LiteralPath $apkPath -Destination (Join-Path $runDirectory 'previous-app-release.apk')
    }
    $buildStartedUtc = [DateTime]::UtcNow
    Invoke-BuildCommand $gradlew ($gradleArguments + @(':app:assembleRelease'))
    if (-not (Test-Path -LiteralPath $apkPath -PathType Leaf)) { throw 'Gradle returned success without an APK.' }
    $apk = Get-Item -LiteralPath $apkPath
    if ($apk.Length -eq 0 -or $apk.LastWriteTimeUtc -lt $buildStartedUtc.AddSeconds(-2)) {
        throw 'The output APK is empty or predates this build.'
    }

    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $archive = [IO.Compression.ZipFile]::OpenRead($apkPath)
    try {
        $nativeEntries = @($archive.Entries | ForEach-Object { $_.FullName } | Where-Object { $_ -match '^lib/[^/]+/[^/]+\.so$' })
        $abis = @($nativeEntries | ForEach-Object { $_.Split('/')[1] } | Sort-Object -Unique)
        $properties = Get-Content -LiteralPath (Join-Path $projectRoot 'android/gradle.properties') -Raw
        $match = [regex]::Match($properties, '(?m)^reactNativeArchitectures\s*=\s*(.+)$')
        if (-not $match.Success) { throw 'Cannot determine configured Android architectures.' }
        $expectedAbis = @($match.Groups[1].Value.Trim().Split(',') | ForEach-Object { $_.Trim() } | Sort-Object -Unique)
        if (@(Compare-Object $expectedAbis $abis).Count -ne 0) { throw 'APK architectures differ from gradle.properties.' }
        foreach ($abi in $expectedAbis) {
            foreach ($library in @('libreanimated.so', 'libworklets.so', 'libreactnative.so')) {
                if ($nativeEntries -notcontains "lib/$abi/$library") { throw "Missing native library: $abi/$library" }
            }
        }
    } finally { $archive.Dispose() }

    $signatureVerified = $false
    $sdk = $env:ANDROID_HOME
    if (-not $sdk) { $sdk = $env:ANDROID_SDK_ROOT }
    if ($sdk -and (Test-Path -LiteralPath (Join-Path $sdk 'build-tools'))) {
        $signer = Get-ChildItem -LiteralPath (Join-Path $sdk 'build-tools') -Directory |
            Where-Object { $_.Name -match '^\d+\.\d+\.\d+$' } |
            Sort-Object { [Version]$_.Name } -Descending |
            ForEach-Object { Join-Path $_.FullName 'apksigner.bat' } |
            Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
        if ($signer) {
            Invoke-BuildCommand $signer @('verify', '--verbose', '--print-certs', $apkPath)
            $signatureVerified = $true
        }
    }
    if (-not $signatureVerified) { Write-BuildLog 'apksigner unavailable: APK signature not verified by this script.' }

    $result = [ordered]@{
        profile = 'internalUnlock'; apk = $apkPath; bytes = $apk.Length
        generatedUtc = $apk.LastWriteTimeUtc.ToString('o'); architectures = $abis
        signatureVerified = $signatureVerified; sha256 = (Get-FileHash -LiteralPath $apkPath -Algorithm SHA256).Hash
        log = $logPath; clean = [bool]$Clean
    }
    [IO.File]::WriteAllText((Join-Path $runDirectory 'result.json'), ($result | ConvertTo-Json -Depth 4), $utf8)
    Write-BuildLog ('APK verified: ' + $apkPath)
    Write-BuildLog ('Size: {0:N2} MiB ({1} bytes)' -f ($apk.Length / 1MB), $apk.Length)
    Write-BuildLog ('Architectures: ' + ($abis -join ', '))
    $exitCode = 0
} catch {
    Write-BuildLog ('FAILED: ' + $_.Exception.Message)
} finally {
    foreach ($name in $internalUnlockEnvironment.Keys) {
        if ($previousEnvironment.ContainsKey($name)) {
            [Environment]::SetEnvironmentVariable($name, $previousEnvironment[$name], 'Process')
        }
    }
    Pop-Location
    Write-Host "Build log: $logPath"
}
exit $exitCode
