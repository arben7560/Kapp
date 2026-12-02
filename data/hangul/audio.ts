export type HangulAudioSource = number;

// Keep existing audio keys so saved exercises resolve to the new recordings.
export const HANGUL_AUDIO_BY_TEXT: Readonly<Record<string, HangulAudioSource>> = {
  "batchim-final-d-닫": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/닫.mp3"),
  "batchim-final-d-옷": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/옷.mp3"),
  "batchim-final-d-있": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/있.mp3"),
  "batchim-final-d-늦": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/늦.mp3"),
  "batchim-final-d-쫓": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/쫓.mp3"),
  "batchim-final-d-붙": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/붙.mp3"),
  "batchim-final-d-놓": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/놓.mp3"),
  "batchim-final-l-달": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/달.mp3"),
  "batchim-final-l-물": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/물.mp3"),
  "batchim-final-m-밤": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/밤.mp3"),
  "batchim-final-m-몸": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/몸.mp3"),
  "batchim-final-p-밥": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/밥.mp3"),
  "batchim-final-p-잎": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/잎.mp3"),
  "batchim-final-ng-방": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/방.mp3"),
  "batchim-final-ng-공": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/공.mp3"),
  "consonnes-simple_가": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/가.mp3"),
  "consonnes-aspirée_카": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/카.mp3"),
  "consonnes-tendue_까": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/까.mp3"),
  "consonnes-simple_다": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/다.mp3"),
  "consonnes-aspirée_타": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/타.mp3"),
  "consonnes-tendue_따": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/따.mp3"),
  "consonnes-simple_바": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/바.mp3"),
  "consonnes-aspirée_파": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/파.mp3"),
  "consonnes-tendue_빠": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/빠.mp3"),
  "consonnes-simple_자": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/자.mp3"),
  "consonnes-aspirée_차": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/차.mp3"),
  "consonnes-tendue_짜": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/짜.mp3"),
  "batchim-liaison-toolbox-1": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/먹어.mp3"),
  "batchim-liaison-toolbox-2": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/집에.mp3"),
  "batchim-liaison-toolbox-3": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/옷이.mp3"),
  "batchim-liaison-toolbox-4": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/한국어.mp3"),
  "한국어": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/한국어.mp3"),
  "가": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 1/가.mp3"),
  "각": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/각.mp3"),
  "간": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/간.mp3"),
  "갇": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/갇.mp3"),
  "갈": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/갈.mp3"),
  "감": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/감.mp3"),
  "갑": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/갑.mp3"),
  "강": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/강.mp3"),
  "기차": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Assembler et lire des syllabes/기차.mp3"),
  "까": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Les cinq consonnes tendues/까.mp3"),
  "꼬리": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Lire les sons tendues/꼬리.mp3"),
  "나": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 1/나.mp3"),
  "나비": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Assembler et lire des syllabes/나비.mp3"),
  "다": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 1/다.mp3"),
  "달": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/달.mp3"),
  "따": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Les cinq consonnes tendues/따.mp3"),
  "따다": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Lire les sons tendues/따다.mp3"),
  "라": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 2/라.mp3"),
  "마": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 1/마.mp3"),
  "먹어": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/먹어.mp3"),
  "모자": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Assembler et lire des syllabes/모자.mp3"),
  "문": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/문.mp3"),
  "물": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/물.mp3"),
  "바": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 1/바.mp3"),
  "바다": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Assembler et lire des syllabes/바다.mp3"),
  "밤": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/밤.mp3"),
  "밥": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/밥.mp3"),
  "빠": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Les cinq consonnes tendues/빠.mp3"),
  "사": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 2/사.mp3"),
  "사과": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/사과.mp3"),
  "사과와 우유를 먹어요": require("../../assets/audio/Nouveau Hangul/Lire des phrases complètes/사과와 우유를 먹어요.mp3"),
  "세계": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/세계.mp3"),
  "싸": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Les cinq consonnes tendues/싸.mp3"),
  "싸다": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Lire les sons tendues/싸다.mp3"),
  "아": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/아.mp3"),
  "아빠": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Lire les sons tendues/아빠.mp3"),
  "아이": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/아이.mp3"),
  "아이가 와요": require("../../assets/audio/Nouveau Hangul/Lire des phrases complètes/아이가 와요.mp3"),
  "애": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les voyelles aux sons proches/애.mp3"),
  "에": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les voyelles aux sons proches/에.mp3"),
  "야": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/야.mp3"),
  "얘": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les voyelles aux sons proches/얘.mp3"),
  "어": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/어.mp3"),
  "여": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/여.mp3"),
  "여우": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/여우.mp3"),
  "여우가 와요": require("../../assets/audio/Nouveau Hangul/Lire des phrases complètes/여우가 와요.mp3"),
  "예": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les voyelles aux sons proches/예.mp3"),
  "오": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/오.mp3"),
  "오이": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/오이.mp3"),
  "옷": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/옷.mp3"),
  "옷이": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/옷이.mp3"),
  "와": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/와.mp3"),
  "왜": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/왜.mp3"),
  "외": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les voyelles aux sons proches/외.mp3"),
  "외교": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/외교.mp3"),
  "요": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/요.mp3"),
  "우": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/우.mp3"),
  "우유": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/우유.mp3"),
  "워": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/워.mp3"),
  "웨": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/웨.mp3"),
  "위": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/위.mp3"),
  "유": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les voyelles en Y/유.mp3"),
  "으": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/으.mp3"),
  "의": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Les autres voyelles composées/의.mp3"),
  "의사": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/의사.mp3"),
  "이": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Les six voyelles repères/이.mp3"),
  "자": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 2/자.mp3"),
  "집": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Lire des mots avec un batchim/집.mp3"),
  "집에": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Première liaison/집에.mp3"),
  "아이가 집에 가요": require("../../assets/audio/Nouveau Hangul/Lire des phrases complètes/아이가 집에 가요.mp3"),
  "짜": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Les cinq consonnes tendues/짜.mp3"),
  "짜다": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Lire les sons tendues/짜다.mp3"),
  "차": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonnes aspirées/차.mp3"),
  "카": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonnes aspirées/카.mp3"),
  "타": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonnes aspirées/타.mp3"),
  "파": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonnes aspirées/파.mp3"),
  "포도": require("../../assets/audio/Nouveau Hangul/Évaluation Hangul/포도.mp3"),
  "하": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Consonne simples 2/하.mp3"),
  "하루": require("../../assets/audio/Nouveau Hangul/Consonnes et syllabes/Assembler et lire des syllabes/하루.mp3"),
  "공": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/공.mp3"),
  "놓": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/놓.mp3"),
  "늦": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/늦.mp3"),
  "닫": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/닫.mp3"),
  "몸": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/몸.mp3"),
  "밖": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/밖.mp3"),
  "방": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/방.mp3"),
  "부엌": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/부엌.mp3"),
  "붙": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/붙.mp3"),
  "안": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/안.mp3"),
  "있": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/있.mp3"),
  "잎": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/잎.mp3"),
  "쫓": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/쫓.mp3"),
  "책": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/책.mp3"),
};

// Dedicated recordings for texts that occur in more than one submodule.
const HANGUL_AUDIO_BY_SCENE: Readonly<Record<string, Readonly<Record<string, HangulAudioSource>>>> = {
  "cvc-structure": {
    "강": require("../../assets/audio/Nouveau Hangul/Batchim essentiels/Construire une syllabe avec un batchim/강.mp3"),
  },
  "blocks": {
    "아": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Le bloc syllabique/아.mp3"),
    "오": require("../../assets/audio/Nouveau Hangul/Blocs et voyelles/Le bloc syllabique/오.mp3"),
  },
  "three-way": {
    "가": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/가.mp3"),
    "까": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/까.mp3"),
    "다": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/다.mp3"),
    "따": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/따.mp3"),
    "바": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/바.mp3"),
    "빠": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/빠.mp3"),
    "자": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/자.mp3"),
    "짜": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/짜.mp3"),
    "차": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/차.mp3"),
    "카": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/카.mp3"),
    "타": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/타.mp3"),
    "파": require("../../assets/audio/Nouveau Hangul/Consonnes tendues/Simple, tendue ou aspirée/파.mp3"),
  },
  "compound-reading": {
    "왜": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/왜.mp3"),
    "위": require("../../assets/audio/Nouveau Hangul/Voyelles composées/Lire avec les voyelles composées/위.mp3"),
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
