export type HangulAudioSource = number;

// Keep existing audio keys so saved exercises resolve to the new recordings.
export const HANGUL_AUDIO_BY_TEXT: Readonly<Record<string, HangulAudioSource>> = {
  "batchim-final-d-닫": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/닫__2948d8c37d5a.mp3"),
  "batchim-final-d-옷": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/옷__ae3d3cef10cc.mp3"),
  "batchim-final-d-있": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/있__fba8406de49a.mp3"),
  "batchim-final-d-늦": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/늦__7ba2654c2b21.mp3"),
  "batchim-final-d-쫓": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/쫓__8d2321817c0e.mp3"),
  "batchim-final-d-붙": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/붙__6cd07fbd34e0.mp3"),
  "batchim-final-d-놓": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/놓__07c3404ea27c.mp3"),
  "batchim-final-l-달": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/달__9d8cf97fc667.mp3"),
  "batchim-final-l-물": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/물__5899a07a5ee0.mp3"),
  "batchim-final-m-밤": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/밤__db7f57473898.mp3"),
  "batchim-final-m-몸": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/몸__374133291813.mp3"),
  "batchim-final-p-밥": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/밥__4e4c5b7996f9.mp3"),
  "batchim-final-p-잎": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/잎__1292cd0e6fee.mp3"),
  "batchim-final-ng-방": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/방__c8580ca5a0d5.mp3"),
  "batchim-final-ng-공": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/공__3d5b5bf60411.mp3"),
  "consonnes-simple_가": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/가__0de56df062f9.mp3"),
  "consonnes-aspirée_카": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/카__e6881edf90d5.mp3"),
  "consonnes-tendue_까": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/까__5c631b1b1bc2.mp3"),
  "consonnes-simple_다": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/다__336d2ac43fa7.mp3"),
  "consonnes-aspirée_타": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/타__c3926820713f.mp3"),
  "consonnes-tendue_따": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/따__42b3465ff029.mp3"),
  "consonnes-simple_바": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/바__0af3b3505dd4.mp3"),
  "consonnes-aspirée_파": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/파__d323692c1f5a.mp3"),
  "consonnes-tendue_빠": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/빠__37afcffd09a1.mp3"),
  "consonnes-simple_자": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/자__34ed00748131.mp3"),
  "consonnes-aspirée_차": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/차__d987b4c28c2a.mp3"),
  "consonnes-tendue_짜": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/짜__493059c372f4.mp3"),
  "batchim-liaison-toolbox-1": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/먹어__420c7a898ea6.mp3"),
  "batchim-liaison-toolbox-2": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/집에__bfcf78961f62.mp3"),
  "batchim-liaison-toolbox-3": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/옷이__1bd57acdc36d.mp3"),
  "batchim-liaison-toolbox-4": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/한국어__fc9e9a3f4512.mp3"),
  "한국어": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/한국어__fc9e9a3f4512.mp3"),
  "가": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 1/가__06d0b1e7f45c.mp3"),
  "각": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/각__7f228bfb43a5.mp3"),
  "간": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/간__bcd9a968f848.mp3"),
  "갇": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/갇__35597a0610d9.mp3"),
  "갈": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/갈__95eb52aa4212.mp3"),
  "감": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/감__71d8cc10b3af.mp3"),
  "갑": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/갑__1c6c493b7676.mp3"),
  "강": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/강__bc4d24707dc6.mp3"),
  "기차": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Assembler et lire des syllabes/기차__977e68c89efc.mp3"),
  "까": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Les cinq consonnes tendues/까__658ef8cae0b0.mp3"),
  "꼬리": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Lire les sons tendues/꼬리__fadd5c6cf6fe.mp3"),
  "나": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 1/나__a04f878dd160.mp3"),
  "나비": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Assembler et lire des syllabes/나비__5629208aa264.mp3"),
  "누": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Assembler et lire des syllabes/누.mp3"),
  "다": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 1/다__2b9733a871f1.mp3"),
  "달": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/달__9d8cf97fc667.mp3"),
  "따": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Les cinq consonnes tendues/따__fff294caeb22.mp3"),
  "따다": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Lire les sons tendues/따다__6483c1f5f804.mp3"),
  "라": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 2/라__2c284c8784e1.mp3"),
  "마": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 1/마__e7c1d2bb941c.mp3"),
  "먹어": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/먹어__420c7a898ea6.mp3"),
  "모자": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Assembler et lire des syllabes/모자__6bd9e68e5e3d.mp3"),
  "문": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/문__5783d334ce70.mp3"),
  "물": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/물__a689ef731201.mp3"),
  "바": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 1/바__3820f2393c1d.mp3"),
  "바다": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Assembler et lire des syllabes/바다__8c75db95cd93.mp3"),
  "밤": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/밤__26b4c109e907.mp3"),
  "밥": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/밥__cac0c9c555e8.mp3"),
  "빠": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Les cinq consonnes tendues/빠__386847c87798.mp3"),
  "사": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 2/사__8f11f284da70.mp3"),
  "사과": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/사과__407f59a049a5.mp3"),
  "사과와 우유를 먹어요": require("../../assets/audio/Nouveau Hangul/Lire des phrases complètes/사과와 우유를 먹어요__4b33d44b222d.mp3"),
  "세계": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/세계__22c77c8ba636.mp3"),
  "싸": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Les cinq consonnes tendues/싸__31aa7cabab55.mp3"),
  "싸다": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Lire les sons tendues/싸다__a7943a37d9b7.mp3"),
  "아": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/아__f31485ea6381.mp3"),
  "아빠": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Lire les sons tendues/아빠__258da3cd0846.mp3"),
  "아이": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/아이__6c5872583201.mp3"),
  "아이가 와요": require("../../assets/audio/Nouveau Hangul/Lire des phrases complètes/아이가 와요__f0dc228c3a62.mp3"),
  "애": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les voyelles aux sons proches/애__e7ff2e8a4992.mp3"),
  "에": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les voyelles aux sons proches/에__ab9f64abaa86.mp3"),
  "야": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/야__1d9963d5e5c1.mp3"),
  "얘": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les voyelles aux sons proches/얘__893e9d5b8732.mp3"),
  "어": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/어__cc38f114f74b.mp3"),
  "여": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/여__4ff8ada6e5ae.mp3"),
  "여우": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/여우__3ca66b82361c.mp3"),
  "여우가 와요": require("../../assets/audio/Nouveau Hangul/Lire des phrases complètes/여우가 와요__76a5f8b0b07e.mp3"),
  "예": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les voyelles aux sons proches/예__c892a764a820.mp3"),
  "오": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/오__226e8a557f00.mp3"),
  "오이": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/오이__d59019c1f718.mp3"),
  "옷": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/옷__43cd8779927f.mp3"),
  "옷이": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/옷이__1bd57acdc36d.mp3"),
  "와": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/와__37a336284554.mp3"),
  "왜": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/왜__fdad1940a8e2.mp3"),
  "외": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les voyelles aux sons proches/외__251cf63a4c59.mp3"),
  "외교": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/외교__ace94a43aa1f.mp3"),
  "요": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/요__498f64d61c75.mp3"),
  "우": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/우__63299c731b26.mp3"),
  "우유": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/우유__dd2da309f716.mp3"),
  "워": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/워__a8bdfd60e575.mp3"),
  "웨": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/웨__5e8b6a368fa1.mp3"),
  "위": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/위__cefb91cebd9d.mp3"),
  "유": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/유__238a3b7e7a8c.mp3"),
  "으": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/으__67ad8d3484f8.mp3"),
  "의": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/의__66382dc16b92.mp3"),
  "의사": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/의사__f26970ec0a20.mp3"),
  "이": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/이__bcfea0e3d476.mp3"),
  "자": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 2/자__637f92a59f66.mp3"),
  "집": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/집__e90eedfde6e1.mp3"),
  "집에": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/집에__bfcf78961f62.mp3"),
  "아이가 집에 가요": require("../../assets/audio/Nouveau Hangul/Lire des phrases complètes/아이가 집에 가요__ac7a3fb54dca.mp3"),
  "짜": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Les cinq consonnes tendues/짜__f09b907d4cba.mp3"),
  "짜다": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Lire les sons tendues/짜다__b7d0ecc8ccda.mp3"),
  "차": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonnes aspirées/차__ea98b28c8b37.mp3"),
  "카": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonnes aspirées/카__565608d8fba3.mp3"),
  "타": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonnes aspirées/타__0c2024560024.mp3"),
  "파": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonnes aspirées/파__0c257b83dbf5.mp3"),
  "포도": require("../../assets/audio/Nouveau Hangul/Évaluation Hangul/포도.mp3"),
  "하": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 2/하__39803d34773e.mp3"),
  "하루": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Assembler et lire des syllabes/하루__f7da4489b611.mp3"),
  "공": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/공__3d5b5bf60411.mp3"),
  "놓": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/놓__07c3404ea27c.mp3"),
  "늦": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/늦__7ba2654c2b21.mp3"),
  "닫": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/닫__2948d8c37d5a.mp3"),
  "몸": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/몸__374133291813.mp3"),
  "밖": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/밖__752f45ebcff7.mp3"),
  "방": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/방__c8580ca5a0d5.mp3"),
  "부엌": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/부엌__18a32e61c0c1.mp3"),
  "붙": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/붙__6cd07fbd34e0.mp3"),
  "안": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/안__0b78888e7962.mp3"),
  "있": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/있__fba8406de49a.mp3"),
  "잎": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/잎__1292cd0e6fee.mp3"),
  "쫓": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/쫓__8d2321817c0e.mp3"),
  "책": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/책__52549d1d8603.mp3"),
};

// Dedicated recordings for texts that occur in more than one submodule.
const HANGUL_AUDIO_BY_SCENE: Readonly<Record<string, Readonly<Record<string, HangulAudioSource>>>> = {
  "cvc-structure": {
    "강": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/강__95911704a3f6.mp3"),
  },
  "blocks": {
    "아": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Le bloc syllabique/아__9c1275e8816e.mp3"),
    "오": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Le bloc syllabique/오__a46cf1e45d90.mp3"),
  },
  "three-way": {
    "가": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/가__0de56df062f9.mp3"),
    "까": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/까__5c631b1b1bc2.mp3"),
    "다": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/다__336d2ac43fa7.mp3"),
    "따": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/따__42b3465ff029.mp3"),
    "바": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/바__0af3b3505dd4.mp3"),
    "빠": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/빠__37afcffd09a1.mp3"),
    "자": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/자__34ed00748131.mp3"),
    "짜": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/짜__493059c372f4.mp3"),
    "차": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/차__d987b4c28c2a.mp3"),
    "카": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/카__e6881edf90d5.mp3"),
    "타": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/타__c3926820713f.mp3"),
    "파": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/파__d323692c1f5a.mp3"),
  },
  "compound-reading": {
    "왜": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/왜__fba8d164d132.mp3"),
    "위": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/위__7ae2757bb75a.mp3"),
  },
};

// Former compilations now play the individual files in the same example order.
const HANGUL_AUDIO_SEQUENCES: Readonly<Record<string, readonly string[]>> = {
  "batchim-toolbox-1": ["책", "밖", "부엌"],
  "batchim-toolbox-2": ["안"],
  "batchim-toolbox-3": ["batchim-final-d-닫", "batchim-final-d-옷", "batchim-final-d-있", "batchim-final-d-늦", "batchim-final-d-쫓", "batchim-final-d-붙", "batchim-final-d-놓"],
  "batchim-toolbox-4": ["batchim-final-l-달", "batchim-final-l-물"],
  "batchim-toolbox-5": ["batchim-final-m-밤", "batchim-final-m-몸"],
  "batchim-toolbox-6": ["batchim-final-p-밥", "batchim-final-p-잎"],
  "batchim-toolbox-7": ["batchim-final-ng-방", "batchim-final-ng-공"],
};

export function getHangulAudioSequence(value: string, sceneId?: string): HangulAudioSource[] | null {
  const segments = value
    .split("|")
    .map((segment) => segment.trim())
    .filter(Boolean)
    .flatMap((segment) => HANGUL_AUDIO_SEQUENCES[segment] ?? [segment]);

  if (segments.length === 0) return null;

  const sceneAudio = sceneId ? HANGUL_AUDIO_BY_SCENE[sceneId] : undefined;
  const sources = segments.map((segment) => sceneAudio?.[segment] ?? HANGUL_AUDIO_BY_TEXT[segment]);
  return sources.every((source): source is HangulAudioSource => source !== undefined)
    ? sources
    : null;
}

export function hasHangulAudio(value: string, sceneId?: string) {
  return getHangulAudioSequence(value, sceneId) !== null;
}

export function getHangulAudioSequenceGapMs(value: string) {
  return value.startsWith("consonnes-simple_") ? 500 : 220;
}
