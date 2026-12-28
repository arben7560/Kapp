import { GRAMMAR_STAGE_IDS, type GrammarStageId } from "./types.ts";

export type GrammarLessonGuideFormula = {
  pattern: string;
  explanation: string;
};

export type GrammarLessonGuideStep = {
  title: string;
  explanation: string;
};

export type GrammarLessonGuideExamplePart = {
  korean: string;
  french: string;
  role: string;
};

export type GrammarLessonGuideExample = {
  korean: string;
  french: string;
  parts: readonly GrammarLessonGuideExamplePart[];
};

export type GrammarLessonGuideMistake = {
  mistake: string;
  correction: string;
};

export type GrammarLessonGuide = {
  stageId: GrammarStageId;
  introduction: string;
  mainRule: string;
  formula: GrammarLessonGuideFormula;
  steps: readonly GrammarLessonGuideStep[];
  examples: readonly GrammarLessonGuideExample[];
  commonMistakes: readonly GrammarLessonGuideMistake[];
  memoryTip: string;
};

/** Même introduction courte et même accès aux détails pour les 40 leçons ; la révision finale reste distincte. */
export const GRAMMAR_QUICK_GUIDE_STAGE_IDS: readonly GrammarStageId[] =
  GRAMMAR_STAGE_IDS.slice(0, 40);

export function isGrammarQuickGuideStage(stageId: GrammarStageId): boolean {
  return GRAMMAR_QUICK_GUIDE_STAGE_IDS.includes(stageId);
}

export const GRAMMAR_LESSON_GUIDES = {
  "sentence-structure": {
    stageId: "sentence-structure",
    introduction:
      "En coréen, tu annonces souvent de qui ou de quoi tu parles, puis ce qui se passe. Dans une phrase simple, l'action vient à la fin.",
    mainRule:
      "Dans ces exercices, commence par le thème si tu le précises. Ajoute les compléments utiles, par exemple le lieu et l’objet. Termine par le verbe. Tu peux omettre le sujet si le contexte permet de le comprendre.",
    formula: {
      pattern: "(thème, si nécessaire) + (objet / lieu / moment) + verbe",
      explanation:
        "Dans 저는 커피를 마셔요, 저는 indique de qui on parle et 커피를 ce qu’on boit. Le verbe 마셔요 exprime l’action. C’est le prédicat de cette phrase. Dans 집에 가요, le sujet est sous-entendu.",
    },
    steps: [
      {
        title: "Pose le contexte",
        explanation:
          "Commence, si nécessaire, par la personne ou la chose dont tu parles. Dans 저는, 저 signifie « moi » et 는 annonce le thème.",
      },
      {
        title: "Ajoute les précisions",
        explanation:
          "Place ensuite les précisions utiles : un objet, un lieu ou un moment. Les petits mots attachés aux noms indiquent leur rôle dans la phrase.",
      },
      {
        title: "Termine par l'action",
        explanation:
          "Dans ces exercices, termine par le verbe : 마셔요 (boire), 가요 (aller), 읽어요 (lire) ou 만나요 (rencontrer).",
      },
    ],
    examples: [
      {
        korean: "저는 커피를 마셔요.",
        french: "Moi, je bois du café.",
        parts: [
          { korean: "저는", french: "moi", role: "thème" },
          { korean: "커피를", french: "du café", role: "objet" },
          { korean: "마셔요", french: "je bois", role: "prédicat" },
        ],
      },
      {
        korean: "집에 가요.",
        french: "Je rentre à la maison.",
        parts: [
          { korean: "집에", french: "à la maison", role: "destination" },
          { korean: "가요", french: "je vais", role: "prédicat" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Reproduire automatiquement l'ordre français sujet + verbe + objet.",
        correction: "Regroupe d'abord le contexte et les compléments, puis place le prédicat à la fin.",
      },
      {
        mistake: "Chercher un sujet écrit dans chaque phrase.",
        correction: "Le coréen omet volontiers le sujet quand la situation permet de le comprendre.",
      },
    ],
    memoryTip:
      "Repère l’action et garde le verbe pour la fin. Pour « je bois du café », termine par 마셔요.",
  },
  "identify-with-copula": {
    stageId: "identify-with-copula",
    introduction:
      "Pour dire « je suis… » ou « c'est… » dans une conversation polie, tu peux ajouter 이에요 ou 예요 après un nom.",
    mainRule:
      "Après une consonne finale (받침), attache 이에요 ; après une voyelle, attache 예요. N'ajoute jamais d'espace entre le nom et cette terminaison.",
    formula: {
      pattern: "nom + 이에요 (après consonne) / nom + 예요 (après voyelle)",
      explanation:
        "Applique ce choix au nom coréen, et non à sa traduction : 학생이에요, 의사예요, 책이에요 et 친구예요. Ce sont les mêmes formes que tu dois reconnaître dans les exercices.",
    },
    steps: [
      {
        title: "Regarde la dernière syllabe",
        explanation:
          "Vérifie si le nom se termine par une consonne finale, appelée 받침, ou par une voyelle.",
      },
      {
        title: "Choisis la bonne forme",
        explanation:
          "Après une consonne, emploie 이에요. Après une voyelle, emploie la forme plus légère 예요.",
      },
      {
        title: "Attache sans espace",
        explanation:
          "이에요 et 예요 sont deux formes de la copule, qui correspond ici au verbe « être ». Écris-les directement après le nom, comme dans 학생이에요 et 마크예요.",
      },
    ],
    examples: [
      {
        korean: "학생이에요.",
        french: "Je suis étudiant.",
        parts: [
          { korean: "학생", french: "étudiant", role: "nom avec consonne finale" },
          { korean: "이에요", french: "suis / est", role: "copule polie" },
        ],
      },
      {
        korean: "마크예요.",
        french: "C'est Marc.",
        parts: [
          { korean: "마크", french: "Marc", role: "nom avec voyelle finale" },
          { korean: "예요", french: "c'est", role: "copule polie" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Écrire 학생 이에요 avec un espace.",
        correction: "Attache toujours la copule au nom : 학생이에요.",
      },
      {
        mistake: "Choisir selon le sens ou l'orthographe française.",
        correction: "Regarde la dernière syllabe du nom en coréen. Se termine-t-elle par une consonne ?",
      },
    ],
    memoryTip:
      "Compare 책이에요 et 친구예요. 책 finit par la consonne ㄱ, donc tu ajoutes 이에요. 친구 finit par la voyelle ㅜ, donc tu ajoutes 예요.",
  },
  "polite-register": {
    stageId: "polite-register",
    introduction:
      "Avec un serveur, un collègue ou une connaissance, le style poli courant est naturel. Tu le reconnais souvent à la terminaison en -요.",
    mainRule:
      "Pour les verbes et adjectifs de ces exercices, ajoute 요 à la forme familière du présent. Ainsi, 먹어 devient 먹어요. Pour dire « je suis étudiant », choisis 학생이에요. 학생입니다 est aussi poli, mais plus formel.",
    formula: {
      pattern: "base conjuguée + 요",
      explanation:
        "Regarde la transformation complète : 먹다 devient 먹어요 et 괜찮다 devient 괜찮아요. Le style formel, comme 좋습니다 ou 학생입니다, est différent du style poli courant demandé ici.",
    },
    steps: [
      {
        title: "Repère la relation",
        explanation:
          "Avec un inconnu, un commerçant ou une personne plus âgée, commence par le registre poli en -요.",
      },
      {
        title: "Conjugue le prédicat",
        explanation:
          "Avec 괜찮다, enlève 다 et ajoute 아 pour obtenir 괜찮아. Ajoute ensuite 요 pour dire 괜찮아요.",
      },
      {
        title: "Vérifie la fin",
        explanation:
          "Vérifie aussi le registre : 좋아요 est poli courant, 좋습니다 est formel et 좋아 est familier. Les exercices te demandent le premier.",
      },
    ],
    examples: [
      {
        korean: "괜찮아요.",
        french: "Ça va.",
        parts: [
          { korean: "괜찮아", french: "aller bien", role: "base conjuguée" },
          { korean: "요", french: "marque polie", role: "registre" },
        ],
      },
      {
        korean: "맛있어요.",
        french: "C'est délicieux.",
        parts: [
          { korean: "맛있어", french: "être délicieux", role: "base conjuguée" },
          { korean: "요", french: "marque polie", role: "registre" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Ajouter 요 directement à la forme du dictionnaire, comme 괜찮다요.",
        correction: "Pour dire « ça va » poliment, ajoute 요 à 괜찮아. Tu obtiens 괜찮아요.",
      },
      {
        mistake: "Employer le registre familier parce que la phrase est courte.",
        correction: "La longueur ne décide pas du registre ; la relation entre les personnes, oui.",
      },
    ],
    memoryTip:
      "Compare 좋아 et 좋아요. Pour répondre poliment à une personne que tu connais peu, garde le 요 final de 좋아요.",
  },
  "introduce-topic": {
    stageId: "introduce-topic",
    introduction:
      "Pour parler de toi, d'aujourd'hui ou d'un objet déjà évoqué, le coréen peut commencer par indiquer le thème : « quant à… ».",
    mainRule:
      "Utilise 은 après une consonne finale (오늘은, 책은) et 는 après une voyelle (저는, 커피는). Dans ces exercices, le mot est le thème de la discussion ou sert à marquer un contraste.",
    formula: {
      pattern: "nom + 은 (après consonne) / 는 (après voyelle) + commentaire",
      explanation:
        "Le groupe avec 은/는 indique de quoi tu parles ; la suite apporte l'information. Dans 오늘은 쉬어요, tu peux aussi opposer aujourd'hui aux autres jours.",
    },
    steps: [
      {
        title: "Choisis ton thème",
        explanation:
          "Décide ce que tu places au premier plan : moi, aujourd'hui, ce café ou un autre élément déjà connu.",
      },
      {
        title: "Regarde la dernière syllabe",
        explanation:
          "Après une consonne finale, ajoute 은. Après une voyelle, ajoute 는.",
      },
      {
        title: "Ajoute le commentaire",
        explanation:
          "Dis ensuite ce que tu veux préciser à propos de ce thème. Tu n’as pas toujours besoin de traduire 은 ou 는 en français.",
      },
    ],
    examples: [
      {
        korean: "저는 프랑스 사람이에요.",
        french: "Moi, je suis français.",
        parts: [
          { korean: "저는", french: "quant à moi", role: "thème après voyelle" },
          { korean: "프랑스 사람", french: "personne française", role: "identité" },
          { korean: "이에요", french: "je suis", role: "copule polie" },
        ],
      },
      {
        korean: "오늘은 쉬어요.",
        french: "Aujourd'hui, je me repose.",
        parts: [
          { korean: "오늘은", french: "quant à aujourd'hui", role: "thème après consonne" },
          { korean: "쉬어요", french: "je me repose", role: "information sur le thème" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Séparer la particule du nom : 저 는.",
        correction: "Écris le thème et sa particule dans le même bloc : 저는.",
      },
      {
        mistake: "Considérer 은/는 comme une traduction automatique de « je » ou « le ».",
        correction: "La particule indique le thème ; le nom placé devant conserve son propre sens.",
      },
    ],
    memoryTip:
      "Pour repérer le thème, essaie de commencer par « quant à… ». Dans 오늘은 쉬어요, « aujourd’hui » est le thème. Selon le contexte, on peut ainsi l’opposer aux autres jours.",
  },
  demonstratives: {
    stageId: "demonstratives",
    introduction:
      "Au magasin, tu peux montrer un objet dans ta main, près de la vendeuse ou loin de vous deux. Le mot choisi dépend de cette position.",
    mainRule:
      "Du point de vue de celui qui parle, utilise 이 pour l'objet près de toi, 그 pour l'objet près de l'autre personne et 저 pour celui qui est loin de vous deux.",
    formula: {
      pattern: "이 / 그 / 저 + nom  ·  이거 / 그거 / 저거 (sans nom)",
      explanation:
        "Place 이, 그 ou 저 devant un nom : 이 가방, 그 신발, 저 건물. Sans nom, choisis 이거, 그거 ou 저거 ; 저기 désigne un lieu, pas un objet.",
    },
    steps: [
      {
        title: "Situe la chose",
        explanation:
          "Où se trouve l’objet ? S’il est près de toi, choisis 이. Près de l’autre personne, choisis 그. Loin de vous deux, choisis 저.",
      },
      {
        title: "Regarde si le nom est dit",
        explanation:
          "Si le nom suit, garde 이/그/저. S'il est remplacé par « cette chose », choisis 이거/그거/저거.",
      },
      {
        title: "Pose une question ou nomme l’objet",
        explanation:
          "Pour demander ce que c’est, dis par exemple 이거 뭐예요? Pour nommer un objet, ajoute 이에요 ou 예요 au nom, comme dans 저 가방이에요.",
      },
    ],
    examples: [
      {
        korean: "이거 뭐예요?",
        french: "Ça, qu’est-ce que c’est ?",
        parts: [
          { korean: "이거", french: "cette chose-ci", role: "près de moi" },
          { korean: "뭐예요?", french: "qu'est-ce que c'est ?", role: "question" },
        ],
      },
      {
        korean: "저 가방이에요.",
        french: "C'est ce sac là-bas.",
        parts: [
          { korean: "저", french: "ce… là-bas", role: "loin des deux" },
          { korean: "가방이에요", french: "c'est un sac", role: "nom + copule" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Dire 이 가방 pour montrer un sac loin de tout le monde.",
        correction: "Pour une chose éloignée des deux personnes, choisis 저 가방.",
      },
      {
        mistake: "Employer 이거 devant un nom, comme 이거 가방.",
        correction: "이거 remplace déjà le nom ; dis 이 가방 ou 이거.",
      },
    ],
    memoryTip:
      "Imagine trois sacs. Pour celui qui est près de toi, dis 이 가방. Pour celui qui est près de la personne à qui tu parles, dis 그 가방. Pour celui qui est loin de vous deux, dis 저 가방.",
  },
  "nominal-questions": {
    stageId: "nominal-questions",
    introduction:
      "Au restaurant ou dans un magasin, tu peux demander ce qu'est un objet, qui est une personne ou combien il en faut.",
    mainRule:
      "Choisis 뭐 pour « quoi », 누구 pour « qui » et 몇 pour « combien ». Dans 몇 명 et 몇 장, le mot qui suit 몇 précise ce qu’on compte. On l’appelle un classificateur. Emploie 명 pour des personnes et 장 pour des billets ou des feuilles.",
    formula: {
      pattern: "quoi : 뭐 · qui : 누구 · combien : 몇 + 명/장",
      explanation:
        "Le mot interrogatif garde la place de l'information cherchée : 이거 뭐예요? ; 저 사람은 누구예요? ; 몇 명이에요? La terminaison reste polie.",
    },
    steps: [
      {
        title: "Identifie l'inconnue",
        explanation:
          "Pour une chose, emploie 뭐, la forme courte de 무엇. Pour une personne, choisis 누구. Pour demander un nombre, emploie 몇.",
      },
      {
        title: "Garde sa place naturelle",
        explanation:
          "Insère le mot interrogatif là où se trouverait la réponse dans la phrase affirmative.",
      },
      {
        title: "Termine poliment",
        explanation:
          "Conserve la terminaison adaptée, par exemple 예요/이에요, puis marque la question par l'intonation et le point d'interrogation.",
      },
    ],
    examples: [
      {
        korean: "누구예요?",
        french: "Qui est cette personne ?",
        parts: [
          { korean: "누구", french: "qui", role: "personne inconnue" },
          { korean: "예요?", french: "est-ce ?", role: "copule polie" },
        ],
      },
      {
        korean: "몇 명이에요?",
        french: "Combien de personnes êtes-vous ?",
        parts: [
          { korean: "몇", french: "combien", role: "quantité inconnue" },
          { korean: "명", french: "personnes", role: "classificateur" },
          { korean: "이에요?", french: "ici, « êtes-vous ? »", role: "copule polie" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Toujours placer le mot interrogatif au début de la question.",
        correction: "Place-le dans le bloc que la réponse viendrait remplacer.",
      },
      {
        mistake: "Employer 몇 seul pour compter des personnes ou des billets.",
        correction: "Ajoute le classificateur adapté : 몇 명 pour les personnes, 몇 장 pour les billets.",
      },
    ],
    memoryTip:
      "Pars de la réponse 커피예요. Pour demander ce que c’est, remplace 커피 par 뭐 et dis 뭐예요? Pour choisir entre 이에요 et 예요, vérifie la dernière syllabe du mot qui précède.",
  },
  existence: {
    stageId: "existence",
    introduction:
      "Pour dire qu'un menu est disponible ou que tu n'as pas le temps, utilise 있어요 ou 없어요. Tu vas aussi apprendre à marquer ce qui existe ou arrive.",
    mainRule:
      "Pour marquer le sujet, ajoute 이 après une consonne finale (시간이, 책이) et 가 après une voyelle (메뉴가, 버스가). Emploie 있어요 pour dire que quelque chose est là ou disponible et 없어요 pour dire que cela manque.",
    formula: {
      pattern: "nom + 이/가 + 있어요 / 없어요",
      explanation:
        "Dans 버스가 와요 (« le bus arrive »), 가 marque le sujet 버스. Compare 커피가 아니에요 (« ce n’est pas du café ») et 커피가 없어요 (« il n’y a pas de café »).",
    },
    steps: [
      {
        title: "Nomme ce qui est là ou ce qui manque",
        explanation:
          "Repère la personne, la chose, le temps ou le service dont tu veux signaler la présence ou l'absence.",
      },
      {
        title: "Marque le sujet avec 이 ou 가",
        explanation:
          "Ajoute 이 après une consonne finale et 가 après une voyelle pour présenter l'élément qui existe ou manque.",
      },
      {
        title: "Choisis présence ou absence",
        explanation:
          "Termine par 있어요 si l'élément est là ou disponible, et par 없어요 s'il ne l'est pas.",
      },
    ],
    examples: [
      {
        korean: "채식 메뉴가 있어요?",
        french: "Y a-t-il un menu végétarien ?",
        parts: [
          { korean: "채식 메뉴가", french: "un menu végétarien", role: "élément recherché" },
          { korean: "있어요?", french: "y en a-t-il ?", role: "existence" },
        ],
      },
      {
        korean: "시간이 없어요.",
        french: "Je n'ai pas le temps.",
        parts: [
          { korean: "시간이", french: "du temps", role: "élément absent" },
          { korean: "없어요", french: "il n'y en a pas", role: "absence" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Traduire « avoir » mot à mot avec une structure française.",
        correction: "Pour dire « je n’ai pas le temps », pars de 시간, « le temps ». Avec 이 et 없어요, tu obtiens 시간이 없어요.",
      },
      {
        mistake: "Employer 없어요 pour nier une identité, alors que la chose est bien présente.",
        correction: "Pour dire « ce n'est pas du café », emploie 아니에요 ; 없어요 signifie « il n'y en a pas ».",
      },
    ],
    memoryTip:
      "Si le restaurant propose un menu végétarien, dis 채식 메뉴가 있어요. S’il n’en propose pas, dis 채식 메뉴가 없어요.",
  },
  "locate-thing": {
    stageId: "locate-thing",
    introduction:
      "Tu veux indiquer où se trouve une personne ou un objet : au café, à l'école, à la maison ou dans un sac.",
    mainRule:
      "Pour localiser quelqu'un ou quelque chose, attache 에 au lieu puis termine par 있어요 : 가방에 있어요 (se trouve dans le sac).",
    formula: {
      pattern: "élément + 은/는 ou 이/가 + lieu + 에 + 있어요",
      explanation:
        "Dans 화장실은 2층에 있어요, 에 indique où se trouvent les toilettes. En Corée, le rez-de-chaussée est généralement le niveau 1 (1층). Le niveau 2 (2층) est juste au-dessus. Pour situer une action, on emploie souvent 에서.",
    },
    steps: [
      {
        title: "Présente l'élément",
        explanation:
          "Annonce ce que tu situes avec 은/는 si c'est le thème, ou 이/가 si tu le présentes comme information nouvelle.",
      },
      {
        title: "Marque le lieu avec 에",
        explanation:
          "Attache 에 au nom du lieu. 2층에 signifie « au niveau 2 » et 가방에 « dans le sac ».",
      },
      {
        title: "Ferme avec 있어요",
        explanation:
          "Termine par 있어요 pour indiquer une présence : 친구가 카페에 있어요. Ici, le lieu n'est pas celui d'une action.",
      },
    ],
    examples: [
      {
        korean: "화장실은 2층에 있어요.",
        french: "Les toilettes sont au niveau 2.",
        parts: [
          { korean: "화장실은", french: "quant aux toilettes", role: "élément situé" },
          { korean: "2층에", french: "au niveau 2", role: "lieu" },
          { korean: "있어요", french: "se trouvent", role: "position" },
        ],
      },
      {
        korean: "카드가 가방에 있어요.",
        french: "La carte est dans le sac.",
        parts: [
          { korean: "카드가", french: "la carte", role: "élément situé" },
          { korean: "가방에", french: "dans le sac", role: "lieu" },
          { korean: "있어요", french: "se trouve", role: "position" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Employer 에서 pour une simple position statique.",
        correction: "Avec 있어요 pour dire où se trouve une chose, utilise 에.",
      },
      {
        mistake: "Placer 있어요 avant le lieu.",
        correction: "Garde le prédicat final : lieu + 에, puis 있어요.",
      },
    ],
    memoryTip:
      "Imagine 에 comme une épingle posée sur une carte : l'objet est fixé à ce lieu, puis 있어요 confirme sa présence.",
  },
  "present-actions": {
    stageId: "present-actions",
    introduction:
      "Tu peux parler d'une action en cours ou d'une habitude avec le présent poli courant : manger, aller quelque part, boire, lire ou étudier.",
    mainRule:
      "Si le verbe se termine par 하다, remplace 하다 par 해요. Pour les autres verbes de la leçon, enlève 다 pour trouver le radical. Ajoute 아요 si sa dernière voyelle est ㅏ ou ㅗ. Sinon, ajoute 어요. Par exemple, 먹다 donne 먹어요 et 공부하다 donne 공부해요.",
    formula: {
      pattern: "radical + 아요 / 어요  ·  하다 → 해요",
      explanation:
        "Le radical est ce qui reste après avoir retiré 다. Certaines formes se contractent : 가다 → 가요, 마시다 → 마셔요. Le présent se distingue du passé (먹었어요) et du futur (먹을 거예요).",
    },
    steps: [
      {
        title: "Retire 다",
        explanation:
          "Pars de la forme du dictionnaire, par exemple 먹다, 마시다 ou 공부하다, et garde le radical : 먹-, 마시- ou 공부하-.",
      },
      {
        title: "Choisis la terminaison",
        explanation:
          "Pour les verbes de cette leçon qui ne finissent pas en 하다, regarde la dernière voyelle du radical. Avec ㅏ ou ㅗ, choisis 아요 (가다 → 가요). Sinon, choisis 어요 (먹다 → 먹어요, 마시다 → 마셔요).",
      },
      {
        title: "Vérifie la forme polie",
        explanation:
          "Un verbe en 하다 devient 해요 : 공부하다 → 공부해요. Le prédicat conjugué reste à la fin de la phrase.",
      },
    ],
    examples: [
      {
        korean: "매일 공부해요.",
        french: "J’étudie tous les jours.",
        parts: [
          { korean: "매일", french: "tous les jours", role: "habitude" },
          { korean: "공부해요", french: "j’étudie", role: "하다 → 해요" },
        ],
      },
      {
        korean: "커피를 마셔요.",
        french: "Je bois du café.",
        parts: [
          { korean: "커피를", french: "du café", role: "objet" },
          { korean: "마셔요", french: "je bois", role: "présent poli" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Garder la forme du dictionnaire (먹다, 공부하다) au lieu du présent poli demandé.",
        correction: "Pour répondre au présent poli, écris 먹어요 ou 공부해요.",
      },
      {
        mistake: "Ajouter mécaniquement 아요 à tous les verbes.",
        correction: "Observe la dernière voyelle : 먹다 donne 먹어요 et 공부하다 donne 공부해요.",
      },
    ],
    memoryTip:
      "Commence par enlever 다, puis écoute la dernière voyelle : ㅏ/ㅗ appellent 아요, les autres appellent 어요, et 하다 devient 해요.",
  },
  "object-actions": {
    stageId: "object-actions",
    introduction:
      "Dans 커피를 마셔요 (« je bois du café »), 커피 désigne ce que tu bois. C’est le complément d’objet direct du verbe. Tu vas apprendre à le marquer avec 을 ou 를.",
    mainRule:
      "Dans ces phrases sans contraste, choisis 을 après une consonne finale (책을, 밥을) et 를 après une voyelle (커피를, 한국어를), puis mets le verbe à la fin.",
    formula: {
      pattern: "(sujet / thème) + objet + 을/를 + verbe",
      explanation:
        "Écris la particule juste après le nom, sans espace. Dans 책을 읽어요, 책 désigne ce que tu lis. Avec 은/는, tu indiques le thème de la phrase. Par exemple, 책은 permet de comparer le livre à autre chose.",
    },
    steps: [
      {
        title: "Trouve ce que l’action concerne",
        explanation:
          "Demande-toi ce que tu bois, lis, apprends ou achètes. C’est ce nom qui recevra 을/를.",
      },
      {
        title: "Regarde la fin du nom",
        explanation:
          "Après une consonne finale, choisis 을 : 책을. Après une voyelle, choisis 를 : 커피를.",
      },
      {
        title: "Place le verbe en dernier",
        explanation:
          "Dans 커피를 마셔요 (« je bois du café »), 커피를 indique ce que tu bois. Le verbe 마셔요 vient à la fin.",
      },
    ],
    examples: [
      {
        korean: "커피를 마셔요.",
        french: "Je bois du café.",
        parts: [
          { korean: "커피를", french: "du café", role: "objet · 를 après une voyelle" },
          { korean: "마셔요", french: "je bois", role: "action" },
        ],
      },
      {
        korean: "책을 읽어요.",
        french: "Je lis un livre.",
        parts: [
          { korean: "책을", french: "un livre", role: "objet · 을 après une consonne finale" },
          { korean: "읽어요", french: "je lis", role: "action" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Employer 이/가 ou 은/는 pour répondre à « Que lis-tu ? » sans contraste.",
        correction: "Dans ces réponses sans contraste, marque ce que tu lis ou bois avec 을 ou 를, comme dans 책을 읽어요 et 커피를 마셔요.",
      },
      {
        mistake: "Placer la particule après le verbe ou oublier qu’elle dépend du dernier son.",
        correction: "La particule suit l’objet : consonne + 을, voyelle + 를.",
      },
    ],
    memoryTip:
      "En français, pose la question « quoi ? » après le verbe. Tu lis quoi ? Un livre. En coréen, ajoute 을 à 책, qui finit par ㄱ, puis place le verbe à la fin pour former 책을 읽어요.",
  },
  "action-location": {
    stageId: "action-location",
    introduction:
      "Pour dire où tu fais quelque chose, ajoute 에서 au nom du lieu. Pour dire où se trouve une personne ou une chose, ajoute 에 au nom du lieu, puis termine par 있어요.",
    mainRule:
      "Pour une activité sur place (공부해요, 먹어요, 만나요), ajoute 에서 au lieu : 카페에서 공부해요. Pour situer quelqu’un ou quelque chose avec 있어요, choisis 에 : 학교에 있어요.",
    formula: {
      pattern: "action : lieu + 에서 + (objet) + verbe  ·  position : lieu + 에 + 있어요",
      explanation:
        "Compare 카페에서 공부해요 (activité) et 학교에 있어요 (position). Dans 식당에서 친구를 만나요, 식당에서 indique où la rencontre a lieu et 친구를 est la personne rencontrée.",
    },
    steps: [
      {
        title: "Identifie le verbe",
        explanation:
          "공부해요, 먹어요 et 만나요 sont des activités ; 있어요 indique une présence ou une position. Regarde le verbe avant de choisir la particule.",
      },
      {
        title: "Marque le lieu selon le verbe",
        explanation:
          "Pour une action : 카페에서 공부해요, 집에서 밥을 먹어요. Pour une position : 학교에 있어요, 도서관에 있어요. La particule suit immédiatement le lieu.",
      },
      {
        title: "Distingue destination et direction",
        explanation:
          "Compare 학교에 가요 (« je vais à l’école ») et 학교에서 공부해요 (« j’étudie à l’école »). Avec 가요 ou 와요, 에 peut marquer la destination. Pour la direction, retiens 로/으로 (« vers ») et pour la limite, 까지 (« jusqu’à »).",
      },
    ],
    examples: [
      {
        korean: "카페에서 공부해요.",
        french: "J’étudie au café.",
        parts: [
          { korean: "카페에서", french: "au café", role: "lieu de l’action" },
          { korean: "공부해요", french: "j’étudie", role: "action" },
        ],
      },
      {
        korean: "학교에 있어요.",
        french: "Je suis à l’école.",
        parts: [
          { korean: "학교에", french: "à l’école", role: "position avec 에" },
          { korean: "있어요", french: "je suis / je me trouve", role: "présence" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Dire 카페에 공부해요 pour « j’étudie au café ».",
        correction: "Le café est le lieu de l’action : 카페에서 공부해요. 에 conviendrait avec 카페에 있어요.",
      },
      {
        mistake: "Employer 에서 pour une position, ou 로/으로 ou 까지 pour situer une activité.",
        correction: "Pour une position : 학교에 있어요. Pour une activité : 집에서 밥을 먹어요. 로/으로 indique plutôt la direction ; 까지, la limite d’un trajet.",
      },
    ],
    memoryTip:
      "Action sur place → 에서. Simple présence → 에. Direction ou limite du trajet → 로/으로 ou 까지.",
  },
  "destination-and-time": {
    stageId: "destination-and-time",
    introduction:
      "Pour savoir si 에 indique une heure ou une destination, regarde le mot qui précède la particule. Dans 세 시에 서울역에 가요, 세 시에 indique l’heure (« à trois heures ») et 서울역에 la destination (« à la gare de Séoul »).",
    mainRule:
      "Avec 가요 ou 와요, ajoute 에 à la destination (서울에 가요, 학교에 와요). Ajoute aussi 에 à l’heure ou au jour de la semaine (두 시에 만나요, 월요일에 출발해요). Compare avec 에서 pour le lieu de départ, 부터 pour le début et 까지 pour la limite.",
    formula: {
      pattern: "destination + 에 + 가요/와요  ·  heure ou jour de la semaine + 에 + verbe",
      explanation:
        "서울에 가요 signifie « je vais à Séoul » ; 서울에서 가요 peut signifier « je pars de Séoul ». 두 시에 친구를 만나요 fixe un rendez-vous à deux heures ; 두 시부터 signifie « à partir de deux heures ».",
    },
    steps: [
      {
        title: "Repère le déplacement",
        explanation:
          "Avec 가요 et 와요, marque le point d’arrivée par 에 : 서울에 가요, 학교에 와요. Pour parler de l’endroit d’où l’on vient, 에서 peut changer complètement le sens : 학교에서 와요.",
      },
      {
        title: "Repère le moment précis",
        explanation:
          "Avec une heure ou un jour de la semaine, utilise 에, comme dans 두 시에 친구를 만나요, 월요일에 출발해요 et 아침 여덟 시에 일어나요. Retiens les formes coréennes 두 시 (« deux heures ») et 여덟 시 (« huit heures »).",
      },
      {
        title: "Distingue le début, la limite et l’objet",
        explanation:
          "두 시부터 signifie « à partir de deux heures » et 학교까지 와요 « venir jusqu’à l’école ». Avec 일어나요 (« se lever »), 여덟 시까지 signifie « au plus tard à huit heures ». Compare avec la particule d’objet 을/를. Dans 두 시에 친구를 만나요, 를 marque la personne que tu retrouves et 에 indique l’heure.",
      },
    ],
    examples: [
      {
        korean: "세 시에 서울역에 가요.",
        french: "Je vais à la gare de Séoul à trois heures.",
        parts: [
          { korean: "세 시에", french: "à trois heures", role: "moment précis" },
          { korean: "서울역에", french: "à la gare de Séoul", role: "destination" },
          { korean: "가요", french: "je vais", role: "déplacement" },
        ],
      },
      {
        korean: "두 시에 친구를 만나요.",
        french: "Je retrouve un ami à deux heures.",
        parts: [
          { korean: "두 시에", french: "à deux heures", role: "moment précis" },
          { korean: "친구를", french: "un ami", role: "personne rencontrée" },
          { korean: "만나요", french: "je retrouve", role: "action" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Employer 에서 pour une destination sans point de départ : 서울역에서 가요.",
        correction: "Le lieu visé prend 에 : 서울역에 가요. 에서 indiquerait plutôt le lieu de départ ou d’une action.",
      },
      {
        mistake: "Confondre l’heure précise et le début ou la limite d’une période.",
        correction: "Compare 두 시에 (« à deux heures ») et 두 시부터 (« à partir de deux heures »). 여덟 시까지 peut signifier « jusqu’à huit heures » ou, avec 일어나요, « au plus tard à huit heures ».",
      },
    ],
    memoryTip:
      "Avec 가요 ou 와요, 서울에 indique la destination et 두 시에 l’heure. Compare 서울에서 와요 (« je viens de Séoul »), 두 시부터 (« à partir de deux heures ») et 서울까지 (« jusqu’à Séoul »).",
  },
  possession: {
    stageId: "possession",
    introduction:
      "La particule 의 relie un possesseur à ce qui lui appartient. Dans la conversation, 저의 devient souvent 제 et 나의 devient 내 : ces formes courtes sont à reconnaître et à employer.",
    mainRule:
      "Pour « mon », choisis 제 devant le nom au registre poli (제 표, 제 이름, 제 여권) et 내 avec un ami proche (내 가방이야). Pour le sac de l’ami, relie 친구 et 가방 par 의 : 친구의 가방.",
    formula: {
      pattern: "친구 + 의 + 가방  ·  제 + nom (poli)  ·  내 + nom (familier)",
      explanation:
        "친구의 가방 signifie « le sac d’un ami ». 제 est la forme courte de 저의 et 내 celle de 나의. Avec la particule de sujet 가, 저 (« je ») devient 제가. Dans 저 표 (« ce billet là-bas »), 저 sert à montrer le billet.",
    },
    steps: [
      {
        title: "Nomme le possesseur",
        explanation:
          "Ton propre billet ou passeport face à un agent → 제 표, 제 여권. Ton sac avec un proche → 내 가방. Un sac appartenant à un ami → 친구의 가방.",
      },
      {
        title: "Relie les deux noms",
        explanation:
          "Entre deux noms, 의 relie le possesseur à l’objet : 친구의 가방, « le sac de l’ami ». À l’oral, cette particule peut être omise, mais l’exercice te demande de l’utiliser explicitement.",
      },
      {
        title: "Choisis le registre de « mon »",
        explanation:
          "제 convient face à un professeur, un contrôleur ou un agent ; 내, avec un ami proche et une fin de phrase familière (-이야). 저 et 나 signifient « moi », 제가 « moi » sujet : ils ne remplacent pas le possessif.",
      },
    ],
    examples: [
      {
        korean: "제 이름은 마크예요.",
        french: "Mon nom est Marc.",
        parts: [
          { korean: "제 이름은", french: "mon nom", role: "제 (mon) + 이름 (nom) + 은 (thème)" },
          { korean: "마크예요", french: "est Marc", role: "identification" },
        ],
      },
      {
        korean: "친구의 가방이에요.",
        french: "C’est le sac d’un ami.",
        parts: [
          { korean: "친구의", french: "d’un ami", role: "possesseur" },
          { korean: "가방이에요", french: "c’est un sac", role: "chose possédée" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Employer 저 ou 제가 pour dire « mon », ou choisir 내 dans un échange poli.",
        correction: "제 signifie « mon » poli, 내 « mon » familier. 저 / 제가 désignent « moi » ; 저 devant un nom peut aussi signifier « ce… là-bas », pas la possession.",
      },
      {
        mistake: "Confondre la possession avec le sujet (친구가 가방이에요) ou inverser les noms (가방의 친구).",
        correction: "Dans 친구의 가방, 의 relie 친구 (« ami ») à 가방 (« sac »). Dans 친구가, 가 marque le sujet.",
      },
    ],
    memoryTip:
      "À qui appartient l’objet ? À moi, face à un inconnu → 제 ; à moi, avec un proche → 내 ; à un ami → 친구의 + nom.",
  },
  "information-questions": {
    stageId: "information-questions",
    introduction:
      "Les mots interrogatifs remplacent directement l’information inconnue dans une phrase coréenne. Ils restent donc à la place naturelle du lieu, du moment, de la raison ou de la quantité demandée.",
    mainRule:
      "Choisis le mot selon ce que tu cherches. 어디 signifie « où », 언제 « quand », 왜 « pourquoi » et 어떻게 « comment ». Pour demander un prix, utilise 얼마. Remplace l’information manquante par ce mot, comme dans 기차가 언제 와요? (« Quand arrive le train ? »).",
    formula: {
      pattern: "(sujet ou complément) + mot interrogatif + verbe ?  ·  왜 + phrase ?  ·  어디예요? (où ?) / 얼마예요? (quel prix ?)",
      explanation:
        "화장실이 어디예요? demande un lieu ; 기차가 언제 와요? l’heure ; 왜 택시를 타요? la raison ; 서울에 어떻게 가요? le moyen ; 이거 얼마예요? le prix. 무슨 signifie « quel » devant un nom (무슨 물건).",
    },
    steps: [
      {
        title: "Définis l’information recherchée",
        explanation:
          "Demande-toi ce qui te manque. Un lieu ? 어디. Un moment ? 언제. Une raison ? 왜. Un moyen ? 어떻게. Un prix ? 얼마. Pour demander « à quel point », on emploie plutôt 얼마나.",
      },
      {
        title: "Remplace le bon bloc",
        explanation:
          "Ne place pas systématiquement le mot au début : 화장실이 어디예요?, 기차가 언제 와요?, 서울에 어떻게 가요?. 왜 peut se placer naturellement avant l’action : 왜 택시를 타요?.",
      },
      {
        title: "Vérifie ce que demande la question",
        explanation:
          "Avec « 기차가 왜 와요? », tu demandes pourquoi le train arrive. Pour demander quand il arrive, choisis 언제. Avec « 서울에 언제 가요? », tu demandes quand la personne va à Séoul. Pour connaître son moyen de transport, choisis 어떻게.",
      },
    ],
    examples: [
      {
        korean: "화장실이 어디예요?",
        french: "Où sont les toilettes ?",
        parts: [
          { korean: "화장실이", french: "les toilettes", role: "sujet de la question" },
          { korean: "어디예요?", french: "sont où ?", role: "emplacement recherché" },
        ],
      },
      {
        korean: "이거 얼마예요?",
        french: "Combien coûte cet article-ci ?",
        parts: [
          { korean: "이거", french: "cet article-ci", role: "élément évalué" },
          { korean: "얼마예요?", french: "combien coûte-t-il ?", role: "prix inconnu" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Traduire l’ordre français et déplacer systématiquement le mot interrogatif au début.",
        correction: "Remplace seulement l’information inconnue à sa place coréenne : 기차가 언제 와요? « Quand arrive le train ? ».",
      },
      {
        mistake: "Choisir une question grammaticale qui ne répond pas à la consigne, ou employer 무슨 sans nom.",
        correction: "Compare « 서울에 언제 가요? » (« Quand allez-vous à Séoul ? ») et « 서울에 어떻게 가요? » (« Comment allez-vous à Séoul ? »). Pour demander le prix, dis 이거 얼마예요? Le mot 무슨 précède un nom, comme dans 무슨 물건 (« quel objet »).",
      },
    ],
    memoryTip:
      "Pose-toi d’abord « où, quand, pourquoi, comment ou combien ? ». Une autre réponse peut former une vraie question, mais ne pas demander la même information.",
  },
  "simple-negation": {
    stageId: "simple-negation",
    introduction:
      "Ces exercices opposent deux cas : 안 nie une action ou une qualité (안 가요, 안 매워요), tandis que nom + 이/가 아니에요 nie une identité (« je ne suis pas… », « ce n’est pas… »).",
    mainRule:
      "Pour nier une action ou une qualité, utilise 안 가요, 안 마셔요 ou 안 매워요. Avec 공부하다, place 안 devant 해요 pour former 공부 안 해요. Pour une identité, utilise nom + 이/가 아니에요 : 학생이 아니에요, 의사가 아니에요.",
    formula: {
      pattern: "안 + verbe ou adjectif  ·  공부하다 → 공부 안 해요  ·  nom + 이/가 아니에요",
      explanation:
        "안 가요 (« je n’y vais pas »), 커피를 안 마셔요 (« je ne bois pas de café ») et 안 매워요 (« ce n’est pas épicé ») utilisent la forme courte. 가지 않아요 est aussi correct mais constitue une forme longue, non demandée ici. 학생이 아니에요 nie une identité.",
    },
    steps: [
      {
        title: "Décide ce que tu nies",
        explanation:
          "Ne pas aller, boire, acheter, étudier, ou ne pas être épicé → 안. Ne pas être étudiant ou médecin, ou dire que ce n’est pas le bon livre ou ton sac → nom + 이/가 아니에요. 없어요 signifie plutôt « ne pas avoir / ne pas se trouver ».",
      },
      {
        title: "Place la négation",
        explanation:
          "Place 안 devant le verbe ou l’adjectif conjugué, comme dans 안 가요, 안 사요 et 안 매워요. Dans 공부 안 해요, 안 se place entre 공부 et 해요. 가지 않아요 / 마시지 않아요 sont aussi grammaticaux, mais les exercices demandent précisément la négation courte. 못 가요 indique plutôt une impossibilité.",
      },
      {
        title: "Forme la négation nominale",
        explanation:
          "Après une consonne finale (받침), choisis 이, comme dans 학생이 아니에요 et 책이 아니에요. Après une voyelle, choisis 가, comme dans 의사가 아니에요 et 커피가 아니에요. Compare 제 가방이 아니에요 (« ce n’est pas mon sac ») et 제 가방이 없어요 (« je n’ai pas mon sac »).",
      },
    ],
    examples: [
      {
        korean: "안 매워요.",
        french: "Ce n’est pas épicé.",
        parts: [
          { korean: "안", french: "ne… pas", role: "négation" },
          { korean: "매워요", french: "être épicé", role: "adjectif" },
        ],
      },
      {
        korean: "학생이 아니에요.",
        french: "Je ne suis pas étudiant.",
        parts: [
          { korean: "학생이", french: "étudiant + particule 이", role: "identité niée" },
          { korean: "아니에요", french: "ne suis pas", role: "forme négative du verbe « être »" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Dire 안이에요 ou 안 예요 pour nier un nom.",
        correction: "Une identité se nie avec 이/가 아니에요 : 학생이 아니에요.",
      },
      {
        mistake: "Confondre la négation courte avec 못 (« ne pas pouvoir »), la forme longue -지 않아요, ou 없어요 (« ne pas avoir / être absent »).",
        correction: "안 가요 est la négation courte demandée ; 가지 않아요 est grammatical mais plus long ; 못 가요 insiste sur l’incapacité ou l’empêchement. Pour « ce n’est pas mon sac », utilise 제 가방이 아니에요, pas 제 가방이 없어요.",
      },
    ],
    memoryTip:
      "« Je ne fais pas » / « ce n’est pas épicé » → 안. « Je ne suis pas étudiant » → 학생이 아니에요. « Je ne peux pas » → 못. « Je ne l’ai pas » → 없어요.",
  },
  "request-item": {
    stageId: "request-item",
    introduction:
      "Au café, au restaurant ou en magasin, tu peux demander ce que tu veux en ajoutant 주세요 après le nom. Pour obtenir le reçu, par exemple, dis 영수증 주세요.",
    mainRule:
      "Place le nom avant 주세요, comme dans 물 주세요 ou 영수증 주세요. Pour adoucir ta demande, tu peux ajouter 좀 avant 주세요, comme dans 커피 좀 주세요. Avec « 있어요? », tu demandes si on en a. Pour demander à quelqu’un de faire quelque chose, utilise le verbe en -아/어 suivi de 주세요.",
    formula: { pattern: "objet / plat + (좀) 주세요", explanation: "물 주세요 demande de l’eau, 영수증 주세요 un reçu, 커피 좀 주세요 un café avec une nuance plus douce. 봉투 있어요? vérifie si des sacs sont disponibles ; 봉투 보여 주세요 demande d’en montrer un, pas de le donner." },
    steps: [
      { title: "Nomme la chose à recevoir", explanation: "Commence par l’objet, la boisson ou le plat : 물 (eau), 영수증 (reçu), 봉투 (sac), 아이스 아메리카노 (americano glacé)." },
      { title: "Choisis une demande directe", explanation: "Pour obtenir de l’eau, dis 물 주세요. Avec « 물 있어요? », tu demandes si on en a. Avec 물이 필요해요, tu dis que tu as besoin d’eau." },
      { title: "Adoucis ta demande avec 좀", explanation: "Dans 커피 좀 주세요, c’est 좀 qui adoucit la demande. Si un verbe précède 주세요, tu demandes une action. Avec 마셔 주세요, tu demandes à quelqu’un de boire. Avec 보여 주세요, tu lui demandes de te montrer quelque chose." },
    ],
    examples: [
      { korean: "물 주세요.", french: "De l’eau, s’il vous plaît.", parts: [{ korean: "물", french: "de l’eau", role: "objet demandé" }, { korean: "주세요", french: "s’il vous plaît", role: "demande" }] },
      { korean: "아이스 아메리카노 주세요.", french: "Un americano glacé, s’il vous plaît.", parts: [{ korean: "아이스 아메리카노", french: "un americano glacé", role: "boisson demandée" }, { korean: "주세요", french: "s’il vous plaît", role: "demande" }] },
    ],
    commonMistakes: [
      { mistake: "Confondre l’objet à recevoir et l’action de l’autre.", correction: "물 주세요 demande de l’eau ; 물 마셔 주세요 demanderait à quelqu’un de boire de l’eau. 영수증 보여 주세요 demande qu’on te montre le reçu, pas qu’on te le remette." },
      { mistake: "Utiliser nom + 주세요 pour demander une action.", correction: "Pour demander une action, utilise la forme du verbe en -아/어 suivie de 주세요. Avec 열다 (« ouvrir »), tu obtiens 문을 열어 주세요 (« Ouvrez la porte, s’il vous plaît »)." },
      { mistake: "Confondre « en avez-vous ? » avec une commande directe.", correction: "Avec « 봉투 있어요? », tu demandes si le magasin a des sacs. La caissière peut comprendre que tu en voudrais un. Pour en demander un directement, dis 봉투 주세요." },
      { mistake: "Croire que 좀 est obligatoire.", correction: "커피 주세요. et 커피 좀 주세요. sont tous les deux corrects ; 좀 adoucit la demande sans changer l’objet demandé." },
    ],
    memoryTip: "Pour demander un article, ajoute (좀) 주세요 à son nom. Pour savoir si on en a, pose la question « 있어요? ». Pour demander une action, utilise le verbe en -아/어 suivi de 주세요.",
  },
  "request-quantity": {
    stageId: "request-quantity",
    introduction:
      "Dans 커피 한 잔 (« une tasse de café »), 잔 vient après le nombre 한 et précise ce qu’on compte. On appelle ce mot un classificateur. Ici, 잔 sert à compter les tasses ou les verres de boisson.",
    mainRule: "Pour compter, dis 하나, 둘, 셋, 넷. Devant 잔, 개, 명 et 장, ces nombres natifs deviennent 한, 두, 세, 네. Ainsi, 셋 devient 세 dans 세 개. 한 잔 signifie « une tasse » et 첫 잔 « la première tasse ». Pour deux portions, 2인분 se lit 이 인분 avec le nombre sino-coréen 이.",
    formula: { pattern: "nom + nombre adapté + classificateur + 주세요", explanation: "La quantité se place avant son unité : 커피 한 잔, 표 두 장, 사과 세 개. 2인분 utilise le nombre sino-coréen 이. Pour compter seul « un, deux, trois », on dit 하나, 둘, 셋 sans formes raccourcies." },
    steps: [
      { title: "Choisis l’unité", explanation: "Utilise 잔 pour compter les tasses ou les verres, 명 pour les personnes, 개 pour les pommes, 장 pour les billets et 인분 pour les portions de repas. On entend aussi 개 quand on compte les articles d’une commande." },
      { title: "Choisis la forme du nombre", explanation: "Devant 잔, 개, 명, 장 : 한, 두, 세, 네. Pour compter à voix haute sans unité : 하나, 둘, 셋, 넷. 첫 잔 signifie « première tasse », pas simplement « une tasse ». Pour 2인분, prononce 이 인분." },
      { title: "Place le groupe avant 주세요", explanation: "Dans une commande, nom + nombre + classificateur + 주세요 : 아메리카노 한 잔 주세요, 표 두 장 주세요, 삼겹살 2인분 주세요. Pour un groupe de personnes : 두 명이에요." },
    ],
    examples: [
      { korean: "아메리카노 한 잔 주세요.", french: "Un americano, s’il vous plaît.", parts: [{ korean: "아메리카노", french: "un americano", role: "élément compté" }, { korean: "한 잔", french: "une tasse", role: "nombre + classificateur" }, { korean: "주세요", french: "s’il vous plaît", role: "demande" }] },
      { korean: "표 두 장 주세요.", french: "Deux billets, s’il vous plaît.", parts: [{ korean: "표", french: "billet(s)", role: "élément compté" }, { korean: "두 장", french: "deux (장, classificateur des objets plats)", role: "nombre + classificateur" }, { korean: "주세요", french: "s’il vous plaît", role: "demande" }] },
      {
        korean: "삼겹살 2인분 주세요.",
        french: "Deux portions de samgyeopsal, s’il vous plaît.",
        parts: [
          { korean: "삼겹살", french: "samgyeopsal (poitrine de porc)", role: "plat commandé" },
          { korean: "2인분", french: "deux portions", role: "nombre sino-coréen + portion" },
          { korean: "주세요", french: "s’il vous plaît", role: "demande" },
        ],
      },
    ],
    commonMistakes: [
      { mistake: "Employer 하나 / 둘 / 셋 / 넷 devant 잔, 명, 개 ou 장.", correction: "Ces formes servent au comptage autonome. Devant le classificateur, prends 한 / 두 / 세 / 네 : 커피 한 잔, 두 명, 사과 세 개, 표 네 장." },
      { mistake: "Employer le mauvais classificateur.", correction: "Choisis l’unité adaptée : 잔 pour une tasse, 장 pour un billet, 명 pour une personne, 개 pour un fruit et 인분 pour une portion." },
      { mistake: "Généraliser les nombres natifs à tous les classificateurs.", correction: "Dans 한 잔 et 두 명, tu emploies des nombres natifs. Pour deux portions de repas, utilise le nombre sino-coréen 이. Le groupe 2인분 se lit 이 인분." },
      { mistake: "Confondre une quantité et un rang, ou la forme autonome et la forme courte.", correction: "첫 잔 désigne la première tasse, 한 잔 une tasse. En comptant à voix haute, dis 셋 (« trois »). Devant 개, dis 세 개." },
    ],
    memoryTip: "Pour compter à voix haute, dis 하나, 둘, 셋, 넷. Devant 잔, 명, 개 ou 장, dis 한, 두, 세, 네. Pour deux portions, dis 이 인분 (2인분). 첫 signifie « premier ».",
  },
  "sino-number-contexts": {
    stageId: "sino-number-contexts",
    introduction:
      "Tu connais déjà 하나, 둘, 셋 pour compter. Une autre série, 일, 이, 삼, sert notamment à lire les prix, les minutes, les mois, les lignes de métro et les numéros de téléphone. Ce sont les nombres sino-coréens.",
    mainRule:
      "Repère d’abord l’unité. À voix haute, dis le nombre puis l’unité. Compare 오천 원 (5 000 wons), 십 분 (dix minutes), 3월 (삼월, mars) et 2호선 (이호선, ligne 2). Dans un numéro de téléphone, lis chaque chiffre séparément. Ainsi, 010 se lit 공일공.",
    formula: {
      pattern: "nombre sino-coréen + unité ; téléphone : chiffres séparés",
      explanation:
        "원 désigne le won, 분 la minute, 월 le mois du calendrier et 호선 une ligne numérotée. Distingue 2호선 (ligne 2 du métro), 2번 출구 (sortie 2) et 2번 버스 (bus n° 2). Dans 010, le zéro se lit généralement 공. La lecture 영 est aussi possible.",
    },
    steps: [
      {
        title: "Repère l’unité ou le contexte",
        explanation:
          "원 indique des wons ; 분, des minutes ; 월, un mois du calendrier ; 호선, une ligne. Un numéro de téléphone se lit chiffre par chiffre.",
      },
      {
        title: "Compare les montants et les durées",
        explanation:
          "Dans 오백 원 (500 wons), 오천 원 (5 000 wons) et 오만 원 (50 000 wons), 오 vaut cinq. C’est 백 (cent), 천 (mille) ou 만 (dix mille) qui change. Compare aussi 구 분 (9 minutes), 십 분 (10 minutes) et 십일 분 (11 minutes).",
      },
      {
        title: "Distingue numéro, date et durée",
        explanation:
          "2호선 est une ligne de métro, 2번 출구 une sortie et 2번 버스 une ligne de bus. 3월 désigne mars ; 삼 개월 une durée de trois mois. 3일 peut désigner le 3 du mois dans un calendrier ou une durée de trois jours selon le contexte. 010 se lit 공일공 chiffre par chiffre.",
      },
    ],
    examples: [
      {
        korean: "이거 만 원이에요.",
        french: "Cet article coûte dix mille wons.",
        parts: [
          { korean: "이거", french: "cet article", role: "objet montré" },
          { korean: "만 원", french: "dix mille wons", role: "prix" },
          { korean: "이에요", french: "est / coûte", role: "identification" },
        ],
      },
      {
        korean: "십 분 후에 출발해요.",
        french: "On part dans dix minutes.",
        parts: [
          { korean: "십 분", french: "dix minutes", role: "durée" },
          { korean: "후에", french: "dans / après", role: "repère temporel" },
          { korean: "출발해요", french: "on part", role: "action" },
        ],
      },
      {
        korean: "2호선이에요.",
        french: "C’est la ligne 2.",
        parts: [
          { korean: "2호선", french: "ligne 2", role: "numéro de ligne" },
          { korean: "이에요", french: "c’est", role: "identification" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Mélanger nombres natifs et sino-coréens pour lire un prix ou des minutes.",
        correction:
          "Dis 오천 원 pour 5 000 wons et 십 분 pour dix minutes. Dans 열 분, le mot 분 sert à compter les personnes avec une marque de respect. Tu parles alors de dix personnes.",
      },
      {
        mistake: "Lire le nombre sans vérifier l’unité qui le suit.",
        correction:
          "3월 (삼월) indique mars, 삼 개월 une durée de trois mois. 3일 peut désigner le 3 du mois dans une date, mais aussi une durée de trois jours : le contexte compte. 2호선 est une ligne de métro, 2번 출구 une sortie.",
      },
      {
        mistake: "Regrouper les chiffres d’un téléphone comme un nombre entier.",
        correction:
          "Lis les chiffres d’un téléphone dans l’ordre : 010 devient 공일공. Le zéro se dit couramment 공 dans ce contexte ; 영 est également possible, mais le QCM demande explicitement la lecture avec 공.",
      },
    ],
    memoryTip:
      "Avant de prononcer le nombre, lis ce qui l’accompagne : 원 (prix), 분 (minutes), 월 (mois), 호선 (ligne). Pour 010, dis 공-일-공, chiffre par chiffre.",
  },
  "coordinate-items": {
    stageId: "coordinate-items",
    introduction:
      "Pour commander deux produits ensemble, relie leurs noms avec 하고 ou (이)랑 : « café et gâteau ». Avec une personne et un verbe, (이)랑 peut aussi signifier « avec » : 친구랑 가요.",
    mainRule:
      "하고 s’attache à n’importe quel nom ; pour (이)랑, choisis 이랑 après consonne (밥이랑, 학생이랑) et 랑 après voyelle (친구랑). Les deux peuvent signifier « et » ou « avec » selon le contexte. (이)나 signifie « ou » ; 만 « seulement ».",
    formula: {
      pattern: "nom + 하고 / (이)랑 + nom + 주세요 ; personne + (이)랑 + verbe",
      explanation:
        "Avec 커피하고 케이크 주세요, tu commandes un café et un gâteau. Avec 밥이랑 국 주세요, tu demandes du riz et de la soupe. Dans 친구랑 가요 (« J’y vais avec un ami »), 친구랑 précise qui t’accompagne. Dans 친구가 가요 (« L’ami y va »), 친구가 est le sujet.",
    },
    steps: [
      {
        title: "Détermine l’intention",
        explanation:
          "Deux choses dans une commande → « et » : 커피하고 케이크 주세요. Une personne qui t’accompagne → « avec » : 친구랑 가요. Le contexte et le verbe indiquent le sens du connecteur.",
      },
      {
        title: "Choisis la forme après le nom",
        explanation:
          "하고 reste identique après les noms. Pour (이)랑, regarde la dernière syllabe du nom : 친구랑 (voyelle), 학생이랑 ou 밥이랑 (consonne finale). 친구이랑 et 학생랑 ne sont pas les formes attendues.",
      },
      {
        title: "Vérifie le sens de la phrase",
        explanation:
          "Vérifie ce que tu commandes. Avec 하고, tu demandes les deux produits. Avec (이)나, tu laisses le choix. Avec 만, tu en demandes un seul. Vérifie aussi qui se déplace. Compare 친구가 가요 (« L’ami y va ») et 친구만 가요 (« Seul l’ami y va »).",
      },
    ],
    examples: [
      {
        korean: "커피하고 케이크 주세요.",
        french: "Un café et un gâteau, s’il vous plaît.",
        parts: [
          { korean: "커피하고", french: "café et", role: "premier produit + liaison" },
          { korean: "케이크", french: "gâteau", role: "second produit" },
          { korean: "주세요", french: "s’il vous plaît", role: "commande" },
        ],
      },
      {
        korean: "밥이랑 국 주세요.",
        french: "Du riz et de la soupe, s’il vous plaît.",
        parts: [
          { korean: "밥이랑", french: "riz et", role: "liaison après consonne finale" },
          { korean: "국", french: "soupe", role: "second produit" },
          { korean: "주세요", french: "s’il vous plaît", role: "commande" },
        ],
      },
      {
        korean: "친구랑 가요.",
        french: "J’y vais avec un ami.",
        parts: [
          { korean: "친구랑", french: "avec un ami", role: "accompagnement après voyelle" },
          { korean: "가요", french: "je vais", role: "action" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Croire que 하고 signifie toujours « et » et (이)랑 toujours « avec ».",
        correction:
          "커피하고 케이크 주세요. et 커피랑 케이크 주세요. sont deux façons naturelles de commander les deux produits. 친구랑 가요. et 친구하고 가요. peuvent tous deux exprimer « avec un ami ».",
      },
      {
        mistake: "Choisir 랑 ou 이랑 sans regarder le nom.",
        correction:
          "Après une voyelle, utilise 랑 : 친구랑. Après une consonne finale, utilise 이랑 : 학생이랑, 밥이랑.",
      },
      {
        mistake: "Confondre « et », « ou » et « seulement » dans une commande.",
        correction:
          "Avec 커피하고 케이크 주세요, tu commandes un café et un gâteau. Avec 커피나 케이크 주세요, tu demandes l’un ou l’autre. Avec 커피만 주세요, tu demandes seulement un café.",
      },
      {
        mistake: "Confondre « J’y vais avec un ami », « L’ami y va » et « Seul l’ami y va ».",
        correction:
          "친구랑 가요. signifie « J’y vais avec un ami » dans le contexte. 친구가 가요. dit que l’ami y va ; 친구만 가요. dit que seul l’ami y va.",
      },
    ],
    memoryTip:
      "Pour obtenir les deux : 하고 ou (이)랑 = « et ». Avec un ami : 친구랑 = « avec ». Après consonne → 이랑 ; après voyelle → 랑. (이)나 = « ou » ; 만 = « seulement ».",
  },
  "choose-alternative": {
    stageId: "choose-alternative",
    introduction:
      "Pour dire « ou » entre deux noms, utilise (이)나, comme dans 커피나 차 (café ou thé) ou 빵이나 케이크 (pain ou gâteau). Entre deux questions complètes, 아니면 signifie « ou alors ».",
    mainRule:
      "Regarde la fin du premier nom. Après une voyelle, ajoute 나 (커피나 차, 버스나 지하철). Après une consonne finale (받침), ajoute 이나 (빵이나 케이크, 물이나 차). Entre deux questions, utilise 아니면 (« ou alors »). 그리고 ajoute une idée, 하고 signifie ici « et » et 만 « seulement ».",
    formula: {
      pattern: "nom + (이)나 + nom ; question + 아니면 + question",
      explanation:
        "Tu peux proposer deux boissons (커피나 차), deux aliments (빵이나 케이크) ou deux moyens de transport (버스나 지하철로 가요). Dans « 지금 가요? 아니면 집에 있어요? », 아니면 introduit la seconde possibilité. À l’oral, il peut aussi relier deux noms.",
    },
    steps: [
      {
        title: "Vérifie le sens voulu",
        explanation:
          "Avec 물이나 차를 마셔요, tu dis que tu bois de l’eau ou du thé. Avec 물하고 차, tu dirais que tu bois les deux. Avec 물만, tu ne bois que de l’eau.",
      },
      {
        title: "Regarde la fin du premier nom",
        explanation:
          "커피 et 버스 finissent par une voyelle : 커피나, 버스나. 빵 et 물 finissent par une consonne finale : 빵이나, 물이나. 커피이나 et 빵나 ne conviennent pas à ces noms.",
      },
      {
        title: "Pour deux questions, propose l’autre option",
        explanation:
          "« 지금 가요? 아니면 집에 있어요? » signifie « Tu pars maintenant ? Ou tu restes chez toi ? » Ici, 아니면 introduit la deuxième possibilité. (이)나 et 하고 s’attachent à un nom. 그리고 ajoute une information.",
      },
    ],
    examples: [
      {
        korean: "커피나 차 있어요?",
        french: "Avez-vous du café ou du thé ?",
        parts: [
          { korean: "커피나 차", french: "café ou thé", role: "deux noms reliés par 나 (« ou »)" },
          { korean: "있어요?", french: "y en a-t-il ?", role: "disponibilité" },
        ],
      },
      {
        korean: "빵이나 케이크를 먹어요.",
        french: "Je mange du pain ou du gâteau.",
        parts: [
          { korean: "빵이나", french: "pain ou", role: "alternative après consonne" },
          { korean: "케이크를", french: "du gâteau", role: "second aliment · 를 marque le groupe entier comme objet" },
          { korean: "먹어요", french: "je mange", role: "action" },
        ],
      },
      {
        korean: "지금 가요? 아니면 집에 있어요?",
        french: "Tu pars maintenant ? Ou tu restes chez toi ?",
        parts: [
          { korean: "지금 가요?", french: "tu pars maintenant ?", role: "première question" },
          { korean: "아니면", french: "ou alors", role: "alternative" },
          { korean: "집에 있어요?", french: "tu restes chez toi ?", role: "seconde question" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Oublier le 받침 lors du choix entre 이나 et 나.",
        correction:
          "Après 커피 (voyelle), dis 커피나 차, pas 커피이나 차. Après 빵 (consonne finale), dis 빵이나 케이크, pas 빵나 케이크.",
      },
      {
        mistake: "Utiliser 하고 pour dire « ou ».",
        correction:
          "커피하고 차 réunit café et thé, tandis que 커피나 차 laisse le choix. 버스하고 지하철을 타요 suggère les deux transports, contrairement à 버스나 지하철로 가요.",
      },
      {
        mistake: "Employer 만 lorsqu’on veut garder les deux possibilités.",
        correction:
          "물만 마셔요 signifie « je bois seulement de l’eau ». 물이나 차를 마셔요 signifie « je bois de l’eau ou du thé ».",
      },
      {
        mistake: "Croire que 아니면 ne s’utilise qu’entre deux phrases.",
        correction:
          "Pour opposer deux questions complètes, utilise 아니면 : 지금 가요? 아니면 집에 있어요? À l’oral, 아니면 peut aussi opposer deux noms : 카드 아니면 현금.",
      },
    ],
    memoryTip:
      "Regarde le premier nom. Après une voyelle, ajoute 나. Après une consonne finale (받침), ajoute 이나. Entre deux questions, emploie 아니면 (« ou alors »). Retiens aussi 하고 (« et »), 만 (« seulement ») et 그리고 (« et puis »).",
  },
  "request-action": {
    stageId: "request-action",
    introduction: "Pour demander poliment à quelqu’un de faire quelque chose, le coréen conjugue le verbe puis ajoute 주세요. Cette formule se distingue de nom + 주세요, qui demande un objet.",
    mainRule: "Retire 다, forme le présent en -아/어, puis ajoute 주세요 : 말하다 → 말해 주세요. La construction porte sur l’action attendue du destinataire.",
    formula: { pattern: "radical + 아/어 주세요", explanation: "La forme conjuguée indique l’action et 주세요 transforme cette action en demande polie : 열어 주세요, « ouvrez, s’il vous plaît »." },
    steps: [
      { title: "Choisis l’action", explanation: "Demande-toi ce que l’autre doit faire : parler, montrer, attendre ou ouvrir." },
      { title: "Conjugue avant 주세요", explanation: "말하다 devient 말해, 열다 devient 열어, 기다리다 devient 기다려. N’ajoute pas 주세요 à la forme du dictionnaire." },
      { title: "Garde l’objet", explanation: "L’objet conserve sa particule : 문을 열어 주세요. Pour demander l’objet lui-même, dis 문 주세요." },
    ],
    examples: [
      { korean: "다시 말해 주세요.", french: "Répétez, s’il vous plaît.", parts: [{ korean: "다시", french: "encore", role: "précision" }, { korean: "말해 주세요", french: "dites, s’il vous plaît", role: "demande d’action" }] },
      { korean: "문을 열어 주세요.", french: "Ouvrez la porte, s’il vous plaît.", parts: [{ korean: "문을", french: "la porte", role: "objet de l’action" }, { korean: "열어 주세요", french: "ouvrez, s’il vous plaît", role: "demande d’action" }] },
    ],
    commonMistakes: [
      { mistake: "Dire 말하다 주세요 ou 열다 주세요.", correction: "Conjugue le verbe avant 주세요 : 말해 주세요, 열어 주세요." },
      { mistake: "Confondre la demande d’une chose et celle d’une action.", correction: "Nom + 주세요 demande un objet ; verbe en -아/어 주세요 demande que l’autre agisse." },
    ],
    memoryTip: "Avant 주세요, écoute ce qui vient : un nom = donne-moi cela ; un verbe conjugué = fais cela pour moi.",
  },
  "polite-instructions": {
    stageId: "polite-instructions",
    introduction: "-(으)세요 est la forme polie de l’impératif coréen : elle sert à demander directement de descendre, d’aller, de lire ou de s’asseoir. En coréen courant, -아/어 주세요 demande plutôt un service précis.",
    mainRule: "Ajoute 세요 après une voyelle, 으세요 après une consonne. Après un radical en ㄹ, le ㄹ disparaît avant 세요 : 살다 → 사세요.",
    formula: { pattern: "radical + (으)세요", explanation: "내리다 → 내리세요 et 앉다 → 앉으세요. La terminaison peut aussi prendre une nuance d’invitation respectueuse." },
    steps: [
      { title: "Pars du radical", explanation: "Retire 다 : 내리다 donne 내리-, 가다 donne 가-, 앉다 donne 앉-." },
      { title: "Adapte au dernier son", explanation: "Voyelle → 세요 : 가세요. Consonne → 으세요 : 앉으세요. Avec ㄹ, supprime ㄹ : 살다 → 사세요." },
      { title: "Choisis la bonne forme", explanation: "Pour donner une consigne ou une invitation à l’impératif poli, emploie -(으)세요. Pour demander un service précis, -아/어 주세요 est souvent plus adapté." },
    ],
    examples: [
      { korean: "여기에서 내리세요.", french: "Descendez ici.", parts: [{ korean: "여기에서", french: "ici", role: "lieu de l’action" }, { korean: "내리세요", french: "descendez", role: "impératif poli" }] },
      { korean: "이쪽 가세요.", french: "Allez par ici.", parts: [{ korean: "이쪽", french: "par ici", role: "direction" }, { korean: "가세요", french: "allez", role: "impératif poli" }] },
    ],
    commonMistakes: [
      { mistake: "Former 가으세요 ou 앉세요 sans tenir compte du dernier son.", correction: "Voyelle → 가세요 ; consonne → 앉으세요. Le choix dépend du radical pour former l’impératif poli." },
      { mistake: "Employer -(으)세요 pour demander une aide personnelle précise.", correction: "Pour demander un service, préfère -아/어 주세요 : 문을 열어 주세요." },
    ],
    memoryTip: "Voyelle, 세요 ; consonne, 으세요 ; ㄹ tombe. Cette terminaison forme l’impératif poli ; pour un service, utilise plutôt -아/어 주세요.",
  },
  "direction-and-means": {
    stageId: "direction-and-means",
    introduction: "(으)로 indique la direction suivie ou le moyen utilisé. La même particule peut donc guider vers la droite, par le métro ou avec une carte.",
    mainRule: "Ajoute 으로 après une consonne sauf ㄹ, et 로 après une voyelle ou ㄹ. Le contexte indique si le groupe exprime une direction ou un moyen.",
    formula: { pattern: "direction + (으)로 + verbe  ·  moyen + (으)로 + verbe", explanation: "오른쪽으로 가세요 signifie « allez vers la droite » ; 지하철로 가요 signifie « j’y vais en métro »." },
    steps: [
      { title: "Détermine le rôle", explanation: "Un côté ou un chemin donne une direction. Un véhicule, un outil ou un mode de paiement donne un moyen." },
      { title: "Observe le dernier son", explanation: "Consonne → 으로 : 오른쪽으로. Voyelle → 로 : 카드로. Avec ㄹ, choisis aussi 로 : 서울로." },
      { title: "Ne confonds pas avec 에", explanation: "에 marque une destination précise ; (으)로 met l’accent sur le chemin ou le moyen : 서울에 가요, 지하철로 가요." },
    ],
    examples: [
      { korean: "카드로 할게요.", french: "Ce sera par carte.", parts: [{ korean: "카드로", french: "par carte", role: "moyen" }, { korean: "할게요", french: "je vais choisir", role: "décision" }] },
      { korean: "지하철로 가요.", french: "J’y vais en métro.", parts: [{ korean: "지하철로", french: "en métro", role: "moyen de transport" }, { korean: "가요", french: "je vais", role: "déplacement" }] },
    ],
    commonMistakes: [
      { mistake: "Dire 지하철에 가요 pour exprimer « en métro ».", correction: "Le métro est le moyen : 지하철로 가요. La destination, elle, prend 에." },
      { mistake: "Ajouter 으로 après ㄹ, comme 서울으로.", correction: "Après ㄹ, utilise 로 : 서울로." },
    ],
    memoryTip: "(으)로 montre la route ou l’outil du déplacement ; 에 nomme le point d’arrivée.",
  },
  "express-desire": {
    stageId: "express-desire",
    introduction: "-고 싶어요 exprime le souhait du locuteur : ce que je veux faire ou ce que j’aimerais faire. La forme se construit avec le radical du verbe, jamais avec la forme du dictionnaire complète.",
    mainRule: "Retire 다, ajoute 고 싶어요 au radical, et garde les particules de l’objet ou du lieu avant le verbe : 카드를 사고 싶어요.",
    formula: { pattern: "radical + 고 싶어요", explanation: "고 싶어요 signifie « vouloir faire » : 가다 → 가고 싶어요, 먹다 → 먹고 싶어요." },
    steps: [
      { title: "Choisis l’action désirée", explanation: "Le souhait porte sur une action : acheter, manger, aller ou apprendre." },
      { title: "Retire 다 et ajoute 고 싶어요", explanation: "사다 devient 사고 싶어요, 가다 devient 가고 싶어요. Il n’y a pas de changement selon la voyelle finale." },
      { title: "Garde les compléments", explanation: "L’objet conserve 을/를 : 티머니 카드를 사고 싶어요. Le verbe final est 싶어요." },
    ],
    examples: [
      { korean: "티머니 카드를 사고 싶어요.", french: "Je voudrais acheter une carte T-money.", parts: [{ korean: "티머니 카드를", french: "une carte T-money", role: "objet désiré" }, { korean: "사고 싶어요", french: "je voudrais acheter", role: "souhait" }] },
      { korean: "한국에 가고 싶어요.", french: "Je veux aller en Corée.", parts: [{ korean: "한국에", french: "en Corée", role: "destination" }, { korean: "가고 싶어요", french: "je veux aller", role: "souhait" }] },
    ],
    commonMistakes: [
      { mistake: "Dire 사고다 싶어요 ou ajouter 고 싶어요 à un nom.", correction: "Retire 다 et attache 고 싶어요 au radical verbal : 사다 → 사고 싶어요." },
      { mistake: "Présenter comme certain le souhait d’une autre personne.", correction: "Pour demander son souhait, pose une question : 뭐 먹고 싶어요?" },
    ],
    memoryTip: "Le souhait s’accroche au verbe : radical + 고 싶어요. L’objet reste devant, avec sa particule.",
  },
  "express-ability": {
    stageId: "express-ability",
    introduction: "-(으)ㄹ 수 있어요/없어요 exprime une capacité personnelle ou la faisabilité réelle d’une action dans une situation. La construction répond à « est-ce possible ? », pas à « est-ce permis ? ».",
    mainRule: "Ajoute ㄹ 수 있어요 après une voyelle et 을 수 있어요 après une consonne. Cette forme ne demande jamais directement la permission : elle vérifie si l’action est réalisable. Remplace 있어요 par 없어요 pour dire que l’action est impossible.",
    formula: { pattern: "radical + (으)ㄹ 수 있어요 / 없어요", explanation: "읽다 devient 읽을 수 있어요, 가다 devient 갈 수 있어요. 수 exprime ici la possibilité." },
    steps: [
      { title: "Identifie le type de possibilité", explanation: "Demande-toi si tu parles d’une capacité personnelle ou de la faisabilité de l’action dans la situation." },
      { title: "Ajoute (으)ㄹ 수", explanation: "Après une voyelle, ㄹ 수 : 가다 → 갈 수. Après une consonne, 을 수 : 읽다 → 읽을 수." },
      { title: "Choisis 있어요 ou 없어요", explanation: "Possibilité présente → 있어요. Impossibilité → 없어요 : 할 수 없어요." },
    ],
    examples: [
      { korean: "여기서 충전할 수 있어요?", french: "Est-il possible de recharger ma carte ici ?", parts: [{ korean: "여기서", french: "ici", role: "lieu de l’action" }, { korean: "충전할 수 있어요?", french: "est-il possible de recharger ?", role: "possibilité" }] },
      { korean: "한국어를 읽을 수 있어요.", french: "Je sais lire le coréen.", parts: [{ korean: "한국어를", french: "le coréen", role: "objet" }, { korean: "읽을 수 있어요", french: "je peux lire", role: "capacité" }] },
    ],
    commonMistakes: [
      { mistake: "Utiliser -아/어도 돼요? pour demander si l’action est possible.", correction: "Possibilité/capacité → -(으)ㄹ 수 있어요? ; autorisation → -아/어도 돼요?. -(으)ㄹ 수 있어요? ne demande jamais directement la permission." },
      { mistake: "Oublier 을/ㄹ avant 수.", correction: "Retire 다 puis forme 갈 수 ou 읽을 수 avant d’ajouter 있어요/없어요." },
    ],
    memoryTip: "수 est la place de la possibilité : radical + (으)ㄹ 수, puis 있어요 si elle existe, 없어요 si elle n’existe pas.",
  },
  "ask-permission": {
    stageId: "ask-permission",
    introduction: "-아/어도 돼요? demande si une action est autorisée. La question porte sur la règle ou l’accord de l’interlocuteur, pas sur ta capacité à réaliser l’action.",
    mainRule: "Conjugue le verbe en -아/어, ajoute 도 돼요? pour demander si l’action est autorisée, puis garde la question à la fin : 사진 찍어도 돼요?",
    formula: { pattern: "verbe en -아/어 + 도 돼요?", explanation: "찍다 devient 찍어도 돼요? et 앉다 devient 앉아도 돼요? La réponse négative fréquente est 안 돼요." },
    steps: [
      { title: "Formule l’action", explanation: "Choisis l’action dont tu veux vérifier l’autorisation : prendre une photo, t’asseoir ou ouvrir." },
      { title: "Conjugue avant 도", explanation: "찍다 → 찍어도, 앉다 → 앉아도, 하다 → 해도. 도 suit la forme conjuguée." },
      { title: "Pose la question", explanation: "Termine par 돼요? : 사진 찍어도 돼요? signifie « est-ce permis de prendre une photo ? »." },
    ],
    examples: [
      { korean: "사진 찍어도 돼요?", french: "Puis-je prendre une photo ?", parts: [{ korean: "사진", french: "une photo", role: "objet" }, { korean: "찍어도 돼요?", french: "puis-je prendre ?", role: "permission" }] },
      { korean: "여기 앉아도 돼요?", french: "Puis-je m’asseoir ici ?", parts: [{ korean: "여기", french: "ici", role: "lieu" }, { korean: "앉아도 돼요?", french: "puis-je m’asseoir ?", role: "permission" }] },
    ],
    commonMistakes: [
      { mistake: "Dire -(으)ㄹ 수 있어요? lorsqu’on demande l’accord de quelqu’un.", correction: "La permission se demande avec -아/어도 돼요? ; 수 있어요? vérifie la possibilité." },
      { mistake: "Ajouter 도 à la forme du dictionnaire : 찍다도 돼요?.", correction: "Conjugue d’abord : 찍다 → 찍어도 돼요?." },
    ],
    memoryTip: "도 돼요? demande « est-ce permis ? ». La forme conjuguée arrive avant 도, comme une marche avant la question.",
  },
  "express-inability": {
    stageId: "express-inability",
    introduction: "Ce module entraîne uniquement 못 pour dire qu’une action est impossible ou hors de tes capacités. La négation 안 est rappelée pour éviter la confusion : 안 dit que l’action n’est pas faite ou qu’on choisit de ne pas la faire.",
    mainRule: "Place 못 juste avant le verbe : 못 가요, 못 먹어요. Avec un verbe en 하다, place 못 devant 해요 : 운전을 못 해요.",
    formula: { pattern: "못 + verbe conjugué", explanation: "못 가요 signifie « je ne peux pas y aller » : une contrainte, une limite ou la situation empêche l’action. 안 가요 signifie « je n’y vais pas » : ce n’est pas la forme travaillée ici." },
    steps: [
      { title: "Cherche l’empêchement", explanation: "Utilise 못 si l’action est impossible à cause de la situation, d’une limite ou d’une compétence insuffisante." },
      { title: "Place 못 devant l’action", explanation: "못 précède le verbe conjugué : 못 알아들어요, 못 먹어요. Il ne se place pas après le verbe." },
      { title: "Ne confonds pas avec 안", explanation: "Choix ou négation simple → 안. Incapacité ou empêchement → 못 : 안 가요 / 못 가요. Dans les exercices de ce module, la situation indique toujours un empêchement et la réponse attendue est donc en 못." },
    ],
    examples: [
      { korean: "잘 못 알아들어요.", french: "Je ne comprends pas bien.", parts: [{ korean: "잘", french: "bien", role: "degré" }, { korean: "못 알아들어요", french: "je ne peux pas comprendre", role: "incapacité" }] },
      { korean: "매운 음식을 못 먹어요.", french: "Je ne peux pas manger de plats épicés.", parts: [{ korean: "매운 음식을", french: "des plats épicés", role: "objet" }, { korean: "못 먹어요", french: "ne peux pas manger", role: "incapacité" }] },
      { korean: "아파서 오늘 못 가요.", french: "Je ne peux pas y aller aujourd’hui parce que je suis malade.", parts: [{ korean: "아파서", french: "parce que je suis malade", role: "empêchement" }, { korean: "오늘 못 가요", french: "je ne peux pas y aller aujourd’hui", role: "incapacité" }] },
    ],
    commonMistakes: [
      { mistake: "Employer 안 pour exprimer une incapacité.", correction: "Dis 못 가요 si tu ne peux réellement pas y aller ; 안 가요 exprime plutôt le choix ou la négation." },
      { mistake: "Confondre une difficulté de perception et le choix de ne pas écouter.", correction: "잘 안 들려요 (« je n’entends pas bien ») peut aussi être naturel en cas de douleur à l’oreille : ce n’est pas une erreur. 못 들어요 exprime ici un empêchement à écouter ; 듣고 싶지 않아요 signifie plutôt « je ne veux pas écouter »." },
      { mistake: "Placer 못 après le verbe ou conserver 못 하다 dans un verbe composé.", correction: "Place-le avant l’action conjuguée : 못 해요, 운전을 못 해요." },
    ],
    memoryTip: "안 ferme la porte par choix ; 못 dit que la porte ne s’ouvre pas. Pour ce module, cherche toujours la cause qui empêche l’action et place 못 juste devant le verbe.",
  },
  "add-item": {
    stageId: "add-item",
    introduction: "도 ajoute un élément à ce qui vient d’être dit : « aussi » ou parfois « même ». La particule se colle au groupe ajouté et remplace généralement la particule précédente.",
    mainRule: "Attache 도 au nom ou au groupe que tu ajoutes : 물도 주세요, « de l’eau aussi ». Quand 도 remplace une particule, ne conserve pas 은/는, 이/가 ou 을/를.",
    formula: { pattern: "élément ajouté + 도 + prédicat", explanation: "도 peut marquer une personne ou un objet : 저도 가요, 김치도 주세요. Compare 물도 주세요 (« de l’eau aussi »), 물을 주세요 (« de l’eau ») et 물만 주세요 (« seulement de l’eau »)." },
    steps: [
      { title: "Repère ce qui est déjà là", explanation: "Identifie la personne ou la chose déjà mentionnée : quelqu’un commande, part, boit ou choisit un élément." },
      { title: "Ajoute le nouvel élément", explanation: "Colle 도 au groupe ajouté : 물도, 저도, 김치도. Avec un nom qui portait 을/를, 은/는 ou 이/가, 도 prend généralement sa place." },
      { title: "Vérifie le sens", explanation: "도 signifie « aussi ». Une phrase neutre comme 물을 주세요 demande de l’eau ; 만 signifie « seulement » et change la consigne : 물만 주세요." },
    ],
    examples: [
      { korean: "물도 주세요.", french: "De l’eau aussi, s’il vous plaît.", parts: [{ korean: "물도", french: "de l’eau aussi", role: "élément ajouté" }, { korean: "주세요", french: "s’il vous plaît", role: "demande" }] },
      { korean: "저도 가요.", french: "Moi aussi, j’y vais.", parts: [{ korean: "저도", french: "moi aussi", role: "personne ajoutée" }, { korean: "가요", french: "je vais", role: "action" }] },
      { korean: "커피도 마셔요.", french: "Je bois aussi du café.", parts: [{ korean: "커피도", french: "du café aussi", role: "boisson ajoutée" }, { korean: "마셔요", french: "je bois", role: "action" }] },
    ],
    commonMistakes: [
      { mistake: "Écrire 저는도 ou 물을도 en conservant la particule précédente.", correction: "도 remplace généralement la particule : 저도, 물도." },
      { mistake: "Choisir 도 simplement parce qu’un nouvel objet apparaît.", correction: "Vérifie qu’un autre élément est déjà présent dans le contexte : 물도 signifie « de l’eau aussi », tandis que 물을 reste une demande neutre." },
      { mistake: "Confondre 도 avec 만.", correction: "도 ajoute un élément : 빵도 주세요, « du pain aussi ». 만 limite le choix : 빵만 주세요, « seulement du pain »." },
      { mistake: "Confondre 도 avec 하고.", correction: "« aussi » → 도 ; « et / avec » → 하고 ou (이)랑." },
    ],
    memoryTip: "도 signifie « ajoute celui-ci aussi » : colle-le directement à l’élément qui rejoint la scène.",
  },
  "limit-request": {
    stageId: "limit-request",
    introduction: "Cette leçon entraîne la forme affirmative 만 있어요 pour annoncer qu’un seul élément est disponible. Contrairement à 도, 만 n’ajoute pas : il restreint l’information à l’élément indiqué.",
    mainRule: "Attache 만 directement au groupe disponible, puis termine par 있어요 : 물만 있어요, « il n’y a que de l’eau ». Cette forme sert à annoncer ce qui est disponible. Comme 도, 만 remplace généralement la particule précédente.",
    formula: { pattern: "élément disponible + 만 + 있어요", explanation: "Place 만 après le groupe complet : 물만 있어요, 커피만 있어요. Ici, on garde la phrase affirmative de la leçon." },
    steps: [
      { title: "Repère l’élément disponible", explanation: "Identifie l’unique élément que tu veux annoncer : de l’eau, du café ou une autre boisson." },
      { title: "Place 만 après ce groupe", explanation: "Colle 만 au groupe complet : 물만, 커피만. Le classificateur reste avant 만." },
      { title: "Garde 있어요", explanation: "La leçon demande une phrase affirmative : élément + 만 + 있어요. Ne remplace pas cette forme par une négation." },
    ],
    examples: [
      { korean: "물만 있어요.", french: "Il n’y a que de l’eau.", parts: [{ korean: "물만", french: "seulement de l’eau", role: "élément disponible" }, { korean: "있어요", french: "il y a", role: "existence affirmative" }] },
      { korean: "커피만 있어요.", french: "Il n’y a que du café.", parts: [{ korean: "커피만", french: "seulement du café", role: "élément disponible" }, { korean: "있어요", french: "il y a", role: "existence affirmative" }] },
    ],
    commonMistakes: [
      { mistake: "Utiliser 도 pour dire « seulement ».", correction: "La restriction se marque avec 만 : 물만." },
      { mistake: "Remplacer 만 있어요 par 밖에 없어요.", correction: "밖에 + 없어요 exprime aussi une exclusion, mais avec une construction négative. Cette leçon entraîne uniquement la forme affirmative 만 있어요 ; pour parler de ce que l’on possède, 밖에 없어요 peut toutefois sonner plus naturel." },
    ],
    memoryTip: "Annonce d’abord l’élément disponible, colle 만, puis garde 있어요 : 물만 있어요. La forme négative 밖에 없어요 appartient à une autre construction.",
  },
  "range-and-limit": {
    stageId: "range-and-limit",
    introduction: "부터 et 까지 encadrent une période, un trajet ou une limite. 부터 marque le point de départ et 까지 le point d’arrivée ; ils peuvent être employés ensemble ou séparément.",
    mainRule: "Ajoute 부터 après le début et 까지 après la fin ou la limite : 아홉 시부터 다섯 시까지, « de neuf heures à cinq heures ». ",
    formula: { pattern: "début + 부터 + fin / limite + 까지", explanation: "La paire porte sur le temps ou l’espace : 월요일부터 금요일까지 ou 서울역까지." },
    steps: [
      { title: "Repère le départ", explanation: "Le jour, l’heure ou le lieu de départ reçoit 부터 : 아홉 시부터, 월요일부터." },
      { title: "Repère la limite", explanation: "La fin d’une période ou d’un trajet reçoit 까지 : 다섯 시까지, 서울역까지." },
      { title: "Utilise un seul marqueur si besoin", explanation: "Pour dire seulement « jusqu’à », 까지 suffit. 부터 peut aussi marquer seul un début." },
    ],
    examples: [
      { korean: "아홉 시부터 다섯 시까지예요.", french: "Les horaires sont de neuf heures à cinq heures.", parts: [{ korean: "아홉 시부터", french: "à partir de neuf heures", role: "début" }, { korean: "다섯 시까지", french: "jusqu’à cinq heures", role: "fin" }, { korean: "예요", french: "sont", role: "identification" }] },
      { korean: "서울역까지 가요.", french: "Je vais jusqu’à la gare de Séoul.", parts: [{ korean: "서울역까지", french: "jusqu’à la gare de Séoul", role: "limite du trajet" }, { korean: "가요", french: "je vais", role: "déplacement" }] },
    ],
    commonMistakes: [
      { mistake: "Utiliser 에 pour exprimer toute la période : 아홉 시에 다섯 시에.", correction: "Le début et la fin se marquent avec 부터 et 까지 : 아홉 시부터 다섯 시까지." },
      { mistake: "Croire que 까지 exige toujours 부터.", correction: "Pour une limite seule, 까지 suffit : 서울역까지 가요." },
    ],
    memoryTip: "부터 lance la ligne, 까지 la termine. Imagine deux bornes autour de la période ou du trajet.",
  },
  "past-event": {
    stageId: "past-event",
    introduction:
      "Pour raconter un événement terminé, le coréen utilise la terminaison polie -았/었어요. Un repère comme 어제 ou 지난주 aide à situer l’action, mais c’est surtout la terminaison du verbe qui indique le passé.",
    mainRule:
      "Retire 다, puis ajoute 았어요 après ㅏ ou ㅗ et 었어요 dans les autres cas. 하다 devient 했어요. Les voyelles se contractent souvent : 가다 devient 갔어요 et 보다 devient 봤어요.",
    formula: {
      pattern: "radical + 았어요 / 었어요  ·  하다 → 했어요",
      explanation:
        "Le radical porte le sens de l’action et la terminaison la présente comme achevée. La forme finale reste polie et se place à la fin de la phrase.",
    },
    steps: [
      {
        title: "Repère l’action terminée",
        explanation:
          "Cherche ce qui s’est déjà produit : réserver, manger, voir ou étudier. Un mot comme 어제, « hier », confirme souvent le repère temporel.",
      },
      {
        title: "Choisis 았 ou 었",
        explanation:
          "Après ㅏ ou ㅗ, choisis 았어요 : 가다 → 갔어요. Pour les autres voyelles, choisis 었어요 : 먹다 → 먹었어요.",
      },
      {
        title: "Vérifie la contraction",
        explanation:
          "Certaines formes se raccourcissent à l’écrit : 보았어요 devient 봤어요, et 하였어요 devient 했어요. Apprends la forme réellement utilisée.",
      },
    ],
    examples: [
      {
        korean: "어제 영화를 봤어요.",
        french: "J’ai regardé un film hier.",
        parts: [
          { korean: "어제", french: "hier", role: "repère passé" },
          { korean: "영화를", french: "un film", role: "objet" },
          { korean: "봤어요", french: "j’ai regardé", role: "보다 → 봤어요" },
        ],
      },
      {
        korean: "예약했어요.",
        french: "J’ai réservé.",
        parts: [
          { korean: "예약", french: "réservation", role: "base nominale" },
          { korean: "했어요", french: "j’ai fait / réservé", role: "하다 → 했어요" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Construire 가었어요 ou 보았어요 dans une phrase débutante sans reconnaître la contraction.",
        correction: "Utilise les formes courantes 갔어요 et 봤어요 ; elles viennent bien de 가다 et 보다 au passé.",
      },
      {
        mistake: "Garder le présent ou le futur avec un repère passé : 어제 영화를 봐요.",
        correction: "Quand l’action est terminée, conjugue le prédicat au passé : 어제 영화를 봤어요.",
      },
    ],
    memoryTip:
      "Le passé ferme une action déjà terminée : observe ㅏ/ㅗ, choisis 았 ou 었, puis vérifie la forme contractée.",
  },
  "future-plan": {
    stageId: "future-plan",
    introduction:
      "-(으)ㄹ 거예요 sert à annoncer un projet prévu ou une prévision. La forme parle de ce qui est envisagé, sans mettre au premier plan une décision prise en réaction à l’interlocuteur.",
    mainRule:
      "Retire 다 et ajoute ㄹ 거예요 après une voyelle, 을 거예요 après une consonne sauf ㄹ : 가다 → 갈 거예요, 먹다 → 먹을 거예요. Après ㄹ, garde ㄹ : 살다 → 살 거예요.",
    formula: {
      pattern: "radical + ㄹ 거예요 / 을 거예요",
      explanation:
        "거예요 suit le radical et transforme l’action en projet ou en prévision. Le lieu, le moment et l’objet gardent leurs particules avant le verbe.",
    },
    steps: [
      {
        title: "Identifie le projet",
        explanation:
          "Demande-toi si l’action est prévue ou probable : partir demain, rencontrer un ami ce week-end, lire un livre.",
      },
      {
        title: "Observe le dernier son",
        explanation:
          "Après une voyelle, ajoute ㄹ : 가다 → 갈 거예요. Après une consonne, ajoute 을 : 먹다 → 먹을 거예요, 읽다 → 읽을 거예요. Un radical en ㄹ garde ㄹ : 살다 → 살 거예요.",
      },
      {
        title: "Garde les compléments",
        explanation:
          "Le moment et la destination restent avant la forme future : 내일 서울에 갈 거예요, « demain, j’irai à Séoul ».",
      },
    ],
    examples: [
      {
        korean: "내일 서울에 갈 거예요.",
        french: "Demain, j’irai à Séoul.",
        parts: [
          { korean: "내일", french: "demain", role: "moment futur" },
          { korean: "서울에", french: "à Séoul", role: "destination" },
          { korean: "갈 거예요", french: "j’irai / je vais aller", role: "projet" },
        ],
      },
      {
        korean: "주말에 친구를 만날 거예요.",
        french: "Je vais voir un ami ce week-end.",
        parts: [
          { korean: "주말에", french: "ce week-end", role: "moment prévu" },
          { korean: "친구를", french: "un ami", role: "personne rencontrée" },
          { korean: "만날 거예요", french: "je vais rencontrer", role: "projet" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Employer 갈게요 pour un voyage déjà prévu sans réaction particulière.",
        correction: "Un simple plan se dit 갈 거예요. 갈게요 annonce plutôt une décision ou une promesse faite maintenant.",
      },
      {
        mistake: "Ajouter la terminaison au dictionnaire complet : 가다ㄹ 거예요 ou 먹다을 거예요.",
        correction: "Retire 다 avant de conjuguer : 가- + ㄹ 거예요, 먹- + 을 거예요.",
      },
    ],
    memoryTip:
      "거예요 dessine un projet à venir. D’abord le radical, puis ㄹ après voyelle ou 을 après consonne.",
  },
  "decision-and-promise": {
    stageId: "decision-and-promise",
    introduction:
      "-(으)ㄹ게요 sert à annoncer ce que le locuteur décide de faire pour répondre à la situation ou à l’interlocuteur. C’est la forme naturelle pour se proposer, rassurer ou promettre quelque chose.",
    mainRule:
      "Retire 다 et ajoute ㄹ게요 après une voyelle, 을게요 après une consonne sauf ㄹ : 열다 → 열게요, 읽다 → 읽을게요. Après ㄹ, garde ㄹ : 살다 → 살게요. Le sujet implicite est généralement « je ».",
    formula: {
      pattern: "radical + ㄹ게요 / 을게요",
      explanation:
        "La terminaison met en avant l’engagement du locuteur. Elle se distingue de -(으)ㄹ 거예요, qui présente plutôt un plan ou une prévision.",
    },
    steps: [
      {
        title: "Cherche la réaction",
        explanation:
          "Quelqu’un demande de l’aide, hésite ou attend une réponse ? Si tu décides de t’en charger maintenant, pense à -ㄹ게요.",
      },
      {
        title: "Forme la terminaison",
        explanation:
          "Après une voyelle, ajoute ㄹ게요 : 하다 → 할게요. Après une consonne, ajoute 을게요 : 읽다 → 읽을게요. Un radical en ㄹ garde ㄹ : 살다 → 살게요.",
      },
      {
        title: "Vérifie le destinataire",
        explanation:
          "-ㄹ게요 est centré sur l’engagement du locuteur. Pour demander l’avis de l’autre, utilise plutôt -(으)ㄹ까요?.",
      },
    ],
    examples: [
      {
        korean: "제가 문을 열게요.",
        french: "Je vais ouvrir la porte.",
        parts: [
          { korean: "제가", french: "moi, je", role: "locuteur engagé" },
          { korean: "문을", french: "la porte", role: "objet" },
          { korean: "열게요", french: "vais ouvrir / je m’en charge", role: "décision" },
        ],
      },
      {
        korean: "카드로 계산할게요.",
        french: "Je vais régler par carte.",
        parts: [
          { korean: "카드로", french: "par carte", role: "moyen" },
          { korean: "계산할게요", french: "je vais régler", role: "décision annoncée" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Utiliser -ㄹ게요 pour décrire un voyage planifié de longue date.",
        correction: "Pour un projet déjà prévu, choisis -ㄹ 거예요. Réserve -ㄹ게요 à une décision prise dans l’échange.",
      },
      {
        mistake: "Dire 갈게요? pour proposer une action commune.",
        correction: "갈게요 annonce ton engagement ; 같이 갈까요? demande si vous partez ensemble.",
      },
    ],
    memoryTip:
      "거예요 décrit ton agenda ; 게요 engage ta parole. Si tu réponds « je m’en charge », pense à -ㄹ게요.",
  },
  "link-actions": {
    stageId: "link-actions",
    introduction:
      "-고 relie deux actions ou deux informations dans une même phrase. Il peut suivre la chronologie, mais son rôle de base est simplement d’enchaîner, comme « et ».",
    mainRule:
      "Retire 다 du premier verbe et ajoute 고, puis conjugue normalement le dernier verbe : 먹다 + 고 + 가다 → 먹고 가요.",
    formula: {
      pattern: "radical 1 + 고 + radical 2 conjugué",
      explanation:
        "La première action reste sous la forme de liaison en -고 et le dernier prédicat porte la terminaison polie, le temps ou la nuance principale.",
    },
    steps: [
      {
        title: "Repère les deux actions",
        explanation:
          "Sépare les actions que tu veux mettre dans la même phrase : manger puis partir, prendre le métro puis changer de ligne.",
      },
      {
        title: "Relie le premier verbe",
        explanation:
          "Retire 다 et ajoute 고 : 먹다 devient 먹고, 타다 devient 타고. Ne mets pas la terminaison polie avant 고.",
      },
      {
        title: "Conjugue la fin",
        explanation:
          "La dernière action ferme la phrase et porte le temps : 먹고 가요, « je mange puis je pars », ou 먹고 갔어요, « j’ai mangé puis je suis parti ».",
      },
    ],
    examples: [
      {
        korean: "밥을 먹고 커피를 마셔요.",
        french: "Je mange puis je bois un café.",
        parts: [
          { korean: "밥을 먹고", french: "manger le repas puis", role: "première action reliée" },
          { korean: "커피를 마셔요", french: "boire un café", role: "action finale" },
        ],
      },
      {
        korean: "지하철을 타고 갈아타요.",
        french: "Je prends le métro puis je change de ligne.",
        parts: [
          { korean: "지하철을 타고", french: "prendre le métro puis", role: "première étape" },
          { korean: "갈아타요", french: "je change de ligne", role: "action finale" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Utiliser -아서 pour une simple suite : 밥을 먹어서 커피를 마셔요.",
        correction: "-고 enchaîne ; -아서 exprime une cause ou une conséquence. Ici, dis 밥을 먹고 커피를 마셔요.",
      },
      {
        mistake: "Conjuguer les deux verbes comme deux phrases séparées avant de les relier.",
        correction: "Le premier verbe prend seulement -고 : 먹고. La terminaison de temps se place sur le dernier prédicat.",
      },
    ],
    memoryTip:
      "-고 est un petit pont entre deux actions : le premier verbe s’y accroche, puis le dernier verbe ferme la phrase.",
  },
  "give-reason": {
    stageId: "give-reason",
    introduction:
      "-아/어서 relie une cause à sa conséquence. Il répond à « pourquoi ? » et permet d’expliquer naturellement un retard, une absence, une excuse ou un choix.",
    mainRule:
      "Retire 다 et ajoute 아서 après ㅏ ou ㅗ, 어서 dans les autres cas ; 하다 devient 해서. La cause vient avant la conséquence : 늦어서 죄송해요.",
    formula: {
      pattern: "cause + 아서 / 어서 + conséquence",
      explanation:
        "La première proposition donne la raison et la seconde exprime le résultat. Dans cette construction débutante, on ne marque généralement pas le passé sur le premier verbe.",
    },
    steps: [
      {
        title: "Trouve le pourquoi",
        explanation:
          "Commence par l’information qui explique l’autre : il pleut, tu es malade, tu es en retard ou tu es fatigué.",
      },
      {
        title: "Choisis 아서 ou 어서",
        explanation:
          "Après ㅏ ou ㅗ, choisis 아서 : 오다 → 와서. Dans les autres cas, choisis 어서 : 늦다 → 늦어서, 피곤하다 → 피곤해서.",
      },
      {
        title: "Place la conséquence ensuite",
        explanation:
          "La raison vient avant ce qu’elle provoque : 비가 와서 택시를 타요, « comme il pleut, je prends un taxi ».",
      },
    ],
    examples: [
      {
        korean: "비가 와서 택시를 타요.",
        french: "Comme il pleut, je prends un taxi.",
        parts: [
          { korean: "비가 와서", french: "comme il pleut", role: "cause" },
          { korean: "택시를 타요", french: "je prends un taxi", role: "conséquence" },
        ],
      },
      {
        korean: "늦어서 죄송해요.",
        french: "Désolé d’être en retard.",
        parts: [
          { korean: "늦어서", french: "parce que je suis en retard", role: "raison" },
          { korean: "죄송해요", french: "je suis désolé", role: "conséquence / réaction" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Employer -고 alors que la première proposition explique la seconde.",
        correction: "Une cause demande -아/어서 : 비가 와서 택시를 타요. -고 se contente d’additionner ou d’enchaîner.",
      },
      {
        mistake: "Ajouter une terminaison polie complète avant 어서 : 늦어요서.",
        correction: "Pars du radical et attache la liaison directement : 늦다 → 늦어서.",
      },
    ],
    memoryTip:
      "-아서/어서 pousse la phrase vers son résultat : cause d’abord, conséquence ensuite.",
  },
  "mark-contrast": {
    stageId: "mark-contrast",
    introduction:
      "-지만 oppose deux informations qui restent toutes les deux vraies. La seconde ne supprime pas la première : quelque chose peut être cher et tout de même agréable.",
    mainRule:
      "Retire 다 du premier verbe ou adjectif, ajoute 지만, puis conjugue la proposition finale : 맵다 → 맵지만 맛있어요.",
    formula: {
      pattern: "proposition 1 + 지만 + proposition 2",
      explanation:
        "-지만 ne dépend pas de la dernière voyelle : le premier radical reçoit directement 지만. La deuxième proposition porte la terminaison polie.",
    },
    steps: [
      {
        title: "Repère le contraste",
        explanation:
          "Cherche deux faits qui semblent aller dans des directions différentes : petit mais confortable, cher mais bon.",
      },
      {
        title: "Attache 지만 au premier radical",
        explanation:
          "Retire 다 puis ajoute 지만 : 작다 → 작지만, 비싸다 → 비싸지만. Il n’y a pas de choix 아/어 ici.",
      },
      {
        title: "Termine la deuxième idée",
        explanation:
          "Conjugue le prédicat final comme d’habitude : 작지만 편해요, « c’est petit mais confortable ».",
      },
    ],
    examples: [
      {
        korean: "맵지만 맛있어요.",
        french: "C’est épicé, mais délicieux.",
        parts: [
          { korean: "맵지만", french: "bien qu’épicé", role: "première information" },
          { korean: "맛있어요", french: "c’est délicieux", role: "information contrastée" },
        ],
      },
      {
        korean: "비싸지만 좋아요.",
        french: "C’est cher, mais ça me plaît.",
        parts: [
          { korean: "비싸지만", french: "bien que cher", role: "obstacle / contraste" },
          { korean: "좋아요", french: "c’est bien / ça me plaît", role: "conclusion" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Utiliser -고 pour exprimer automatiquement « mais ».",
        correction: "-고 ajoute ou enchaîne ; -지만 signale une opposition : 맵지만 맛있어요.",
      },
      {
        mistake: "Conjuguer le premier adjectif en -어요 avant 지만 : 매워요지만.",
        correction: "Retire 다 et ajoute directement 지만 : 맵다 → 맵지만.",
      },
    ],
    memoryTip:
      "지만 garde les deux côtés de la phrase debout : le premier est vrai, le second arrive malgré lui.",
  },
  "simple-condition": {
    stageId: "simple-condition",
    introduction:
      "-(으)면 pose une condition : une action ou une situation doit être vraie pour que la suite se produise. La condition vient avant le résultat, comme dans « s’il pleut, je reste chez moi ».",
    mainRule:
      "Ajoute 면 après une voyelle et 으면 après une consonne sauf ㄹ : 가다 → 가면, 있다 → 있으면. Après ㄹ, garde ㄹ : 살다 → 살면. Avec -(으)면 돼요, la construction signifie « il suffit de… ».",
    formula: {
      pattern: "condition + 면 / 으면 + résultat  ·  action + 면 돼요",
      explanation:
        "La première partie ouvre un scénario et la deuxième dit ce qui se passe dans ce scénario. 돼요 ajoute séparément l’idée de suffisance ou de solution acceptable.",
    },
    steps: [
      {
        title: "Formule le scénario",
        explanation:
          "Demande-toi quelle situation doit être vraie : avoir le temps, pleuvoir ou trouver un prix bas.",
      },
      {
        title: "Observe le dernier son",
        explanation:
          "Après une voyelle, ajoute 면 : 가면. Après une consonne, ajoute 으면 : 있으면, 먹으면. Un radical en ㄹ garde ㄹ devant 면 : 살면.",
      },
      {
        title: "Choisis le résultat",
        explanation:
          "Ajoute la conséquence après la condition : 시간이 있으면 가요. Pour donner une solution suffisante, dis 표를 보여 주면 돼요.",
      },
    ],
    examples: [
      {
        korean: "시간이 있으면 가요.",
        french: "J’y vais si j’ai le temps.",
        parts: [
          { korean: "시간이 있으면", french: "si j’ai le temps", role: "condition" },
          { korean: "가요", french: "j’y vais", role: "résultat" },
        ],
      },
      {
        korean: "여기에서 내리면 돼요.",
        french: "Il suffit de descendre ici.",
        parts: [
          { korean: "여기에서", french: "ici", role: "lieu" },
          { korean: "내리면 돼요", french: "il suffit de descendre", role: "solution suffisante" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Employer -아서 pour une condition : 시간이 있어서 가요.",
        correction: "있어서 signifie « parce que j’ai ». Pour « si j’ai », utilise 있으면 : 시간이 있으면 가요.",
      },
      {
        mistake: "Confondre 내리면 돼요 avec une conséquence automatique comme 내리면 가요.",
        correction: "돼요 signifie que l’action suffit ou convient : 여기에서 내리면 돼요.",
      },
    ],
    memoryTip:
      "면 ouvre une porte conditionnelle : si la première partie est vraie, la seconde devient possible ou suffisante.",
  },
  "necessity-and-obligation": {
    stageId: "necessity-and-obligation",
    introduction:
      "Le coréen distingue l’action obligatoire et la chose nécessaire. -아/어야 해요 dit ce qu’il faut faire ; 필요해요 dit ce dont on a besoin.",
    mainRule:
      "Pour une action, ajoute -아/어야 해요 au radical : 사다 → 사야 해요, 먹다 → 먹어야 해요. Pour un nom nécessaire, utilise nom + 이/가 필요해요.",
    formula: {
      pattern: "radical + 아야/어야 해요  ·  nom + 이/가 필요해요",
      explanation:
        "La première structure impose un verbe. La seconde décrit le besoin d’un objet ou d’une ressource : 여권이 필요해요, « j’ai besoin d’un passeport ».",
    },
    steps: [
      {
        title: "Décide action ou objet",
        explanation:
          "Si la phrase répond à « que faut-il faire ? », choisis -아/어야 해요. Si elle répond à « de quoi a-t-on besoin ? », choisis 필요해요.",
      },
      {
        title: "Conjugue l’action",
        explanation:
          "Après ㅏ ou ㅗ, ajoute 아야 : 사다 → 사야 해요. Dans les autres cas, ajoute 어야 : 먹다 → 먹어야 해요. 하다 devient 해야 해요.",
      },
      {
        title: "Marque le nom nécessaire",
        explanation:
          "Le nom qui est nécessaire prend 이 après consonne ou 가 après voyelle : 여권이 필요해요, 카드가 필요해요.",
      },
    ],
    examples: [
      {
        korean: "표를 사야 해요.",
        french: "Il faut acheter un billet.",
        parts: [
          { korean: "표를", french: "un billet", role: "objet de l’action" },
          { korean: "사야 해요", french: "il faut acheter", role: "obligation" },
        ],
      },
      {
        korean: "여권이 필요해요.",
        french: "J’ai besoin d’un passeport.",
        parts: [
          { korean: "여권이", french: "un passeport", role: "chose nécessaire" },
          { korean: "필요해요", french: "est nécessaire / il me faut", role: "nécessité nominale" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Dire 사도 돼요 pour exprimer une obligation.",
        correction: "사도 돼요 signifie « on peut acheter / c’est permis ». L’obligation se dit 사야 해요.",
      },
      {
        mistake: "Construire 여권을 필요해요 en traitant le besoin comme une action.",
        correction: "Avec 필요해요, le nom nécessaire prend 이/가 : 여권이 필요해요.",
      },
    ],
    memoryTip:
      "야 해요 pousse à agir ; 필요해요 montre le besoin. Demande-toi si tu dois faire quelque chose ou trouver quelque chose.",
  },
  "simple-comparison": {
    stageId: "simple-comparison",
    introduction:
      "Pour comparer, le coréen place la référence avec 보다, puis ajoute 더 devant l’adjectif pour dire « plus ». Pour choisir le meilleur ou le plus grand d’un groupe, utilise 제일.",
    mainRule:
      "Construis référence + 보다 + élément comparé + 이/가 + 더 + adjectif. Sans deuxième terme, 제일 + adjectif forme un superlatif : 이게 제일 싸요.",
    formula: {
      pattern: "A보다 B가 더 + adjectif  ·  B가 제일 + adjectif",
      explanation:
        "보다 suit l’élément auquel on compare. 더 se place juste avant l’adjectif ; 제일 s’emploie quand on compare au moins trois éléments ou un ensemble.",
    },
    steps: [
      {
        title: "Choisis la référence",
        explanation:
          "Décide ce qui sert de point de comparaison : le bus, le café ou un premier sac. Ce groupe reçoit 보다.",
      },
      {
        title: "Marque le comparatif",
        explanation:
          "Place l’élément évalué avec 이/가, puis 더 devant l’adjectif : 버스보다 지하철이 더 빨라요.",
      },
      {
        title: "Passe au superlatif si nécessaire",
        explanation:
          "Si tu sélectionnes un élément parmi plusieurs, remplace la comparaison par 제일 : 이 식당이 제일 좋아요.",
      },
    ],
    examples: [
      {
        korean: "버스보다 지하철이 더 빨라요.",
        french: "Le métro est plus rapide que le bus.",
        parts: [
          { korean: "버스보다", french: "que le bus", role: "référence" },
          { korean: "지하철이", french: "le métro", role: "élément comparé" },
          { korean: "더 빨라요", french: "est plus rapide", role: "comparatif" },
        ],
      },
      {
        korean: "이 식당이 제일 좋아요.",
        french: "Ce restaurant est le meilleur.",
        parts: [
          { korean: "이 식당이", french: "ce restaurant", role: "élément sélectionné" },
          { korean: "제일 좋아요", french: "est le meilleur / me plaît le plus", role: "superlatif" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Mettre 보다 après l’élément comparé : 지하철이 버스보다… puis perdre la référence.",
        correction: "La référence prend 보다 : 버스보다 지하철이 더 빨라요.",
      },
      {
        mistake: "Utiliser 제일 pour comparer seulement deux éléments.",
        correction: "Pour deux éléments, utilise 보다 et 더. 제일 sert à sélectionner le meilleur d’un groupe.",
      },
    ],
    memoryTip:
      "보다 donne le point de départ, 더 augmente l’adjectif, 제일 choisit le numéro un.",
  },
  "make-suggestion": {
    stageId: "make-suggestion",
    introduction:
      "-(으)ㄹ까요? sert à proposer une action commune ou à demander l’avis de l’interlocuteur. La question laisse une place réelle à sa réponse : « on fait cela ? ».",
    mainRule:
      "Retire 다 et ajoute ㄹ까요 après une voyelle, 을까요 après une consonne sauf ㄹ : 가다 → 갈까요?, 먹다 → 먹을까요?. Après ㄹ, garde ㄹ : 살다 → 살까요?.",
    formula: {
      pattern: "radical + ㄹ까요? / 을까요?",
      explanation:
        "La terminaison transforme le verbe en proposition. Elle se distingue de -ㄹ게요, qui annonce ta propre décision, et de -ㄹ 거예요, qui décrit un projet.",
    },
    steps: [
      {
        title: "Vérifie que l’action est partagée",
        explanation:
          "Tu proposes de partir, manger, boire ou vous retrouver ensemble : l’action concerne le groupe, pas seulement toi.",
      },
      {
        title: "Observe le dernier son",
        explanation:
          "Après une voyelle, ajoute ㄹ까요 : 가다 → 갈까요?. Après une consonne, ajoute 을까요 : 먹다 → 먹을까요?. Un radical en ㄹ garde ㄹ : 살다 → 살까요?.",
      },
      {
        title: "Compare les nuances",
        explanation:
          "같이 갈까요? demande un accord. 갈게요 annonce que tu t’en charges. 갈 거예요 présente simplement ton projet.",
      },
    ],
    examples: [
      {
        korean: "같이 갈까요?",
        french: "On y va ensemble ?",
        parts: [
          { korean: "같이", french: "ensemble", role: "action partagée" },
          { korean: "갈까요?", french: "on y va ?", role: "suggestion" },
        ],
      },
      {
        korean: "커피를 마실까요?",
        french: "On prend un café ?",
        parts: [
          { korean: "커피를", french: "un café", role: "objet" },
          { korean: "마실까요?", french: "est-ce qu’on boit ?", role: "proposition" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Dire 갈게요? quand on demande réellement si l’autre veut venir.",
        correction: "갈게요 annonce ta décision. Pour proposer une action commune, dis 같이 갈까요?.",
      },
      {
        mistake: "Ajouter la terminaison à la forme du dictionnaire : 먹다을까요?.",
        correction: "Retire 다 avant la terminaison : 먹다 → 먹을까요?.",
      },
    ],
    memoryTip:
      "까요 garde la porte ouverte à l’autre : tu proposes, puis tu attends son avis.",
  },
  "a1-validation": {
    stageId: "a1-validation",
    introduction:
      "Ce bilan n'introduit aucune nouvelle règle : il vérifie si tu sais réutiliser les notions des 40 leçons, même quand elles sont mélangées. Tu retrouveras des situations du quotidien, des choix de nuance et de vraies phrases à construire.",
    mainRule:
      "25 questions variées, réparties en cinq ensembles : fondations, construction de phrases, quantités et échanges, choix et intentions, temps et liens. Il faut 20 bonnes réponses pour valider cette révision grammaticale. À chaque nouvelle tentative, une partie des notions et des exemples change.",
    formula: {
      pattern: "situation → intention → forme juste → phrase complète",
      explanation:
        "Commence par identifier le message : présence, demande, permission, capacité, projet, cause ou condition. Puis contrôle les particules, la conjugaison, le niveau de politesse et le prédicat final. Ce bilan évalue la grammaire écrite, pas la compréhension orale ni la prononciation.",
    },
    steps: [
      {
        title: "Observe les indices de la situation",
        explanation:
          "Qui parle et à qui ? L'action a-t-elle déjà eu lieu ? Est-ce une demande, une obligation ou une simple possibilité ? Le contexte compte davantage qu'un mot isolé.",
      },
      {
        title: "Choisis une construction cohérente",
        explanation:
          "Distingue 은/는 de 이/가, 에 de 에서, 안 de 못, 도 de 만, -(으)ㄹ 수 있어요 de -아/어도 돼요, et -고 de -아/어서, -지만 ou -(으)면.",
      },
      {
        title: "Relis toute la réponse",
        explanation:
          "Vérifie le nombre et son classificateur, le 받침 des terminaisons, le temps, le registre en -요 et la place du verbe. Dans les remises en ordre, construis réellement la phrase avant de valider.",
      },
    ],
    examples: [
      {
        korean: "저는 학생이에요.",
        french: "Je suis étudiant.",
        parts: [
          { korean: "저는", french: "moi, je", role: "thème de la phrase" },
          { korean: "학생이에요.", french: "suis étudiant", role: "identification au poli courant" },
        ],
      },
      {
        korean: "커피 두 잔하고 물도 주세요.",
        french: "Deux cafés et de l'eau aussi, s'il vous plaît.",
        parts: [
          { korean: "커피 두 잔하고", french: "deux tasses de café et", role: "nombre, classificateur et coordination" },
          { korean: "물도", french: "de l'eau aussi", role: "addition avec 도" },
          { korean: "주세요.", french: "s'il vous plaît / donnez-moi", role: "demande polie" },
        ],
      },
      {
        korean: "어제는 비가 와서 지하철로 갔어요.",
        french: "Hier, comme il pleuvait, j'y suis allé en métro.",
        parts: [
          { korean: "어제는", french: "hier", role: "repère temporel" },
          { korean: "비가 와서", french: "comme il pleuvait", role: "cause avec -아/어서" },
          { korean: "지하철로", french: "en métro", role: "moyen de transport" },
          { korean: "갔어요.", french: "je suis allé", role: "verbe au passé" },
        ],
      },
      {
        korean: "내일 시간이 있으면 같이 갈까요?",
        french: "Demain, si tu as le temps, on y va ensemble ?",
        parts: [
          { korean: "내일", french: "demain", role: "moment" },
          { korean: "시간이 있으면", french: "si tu as le temps", role: "condition" },
          { korean: "같이 갈까요?", french: "on y va ensemble ?", role: "proposition polie" },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: "Chercher une terminaison au hasard sans tenir compte de la situation.",
        correction:
          "Oppose toujours le sens : 갈 거예요 (projet prévu), 갈게요 (engagement du locuteur), 갈까요? (proposition à deux).",
      },
      {
        mistake: "Confondre action possible, action autorisée et action obligatoire.",
        correction:
          "할 수 있어요 = c'est faisable ; 해도 돼요 = c'est permis ; 해야 해요 = c'est obligatoire.",
      },
      {
        mistake: "Repérer le verbe sans contrôler les autres éléments.",
        correction:
          "La bonne terminaison ne suffit pas : vérifie 은/는, 을/를, 에/에서, les classificateurs et l'ordre de la phrase.",
      },
    ],
    memoryTip:
      "Ce bilan mesure tes acquis à l'écrit sur un échantillon de notions : refaire la révision permet de rencontrer celles qui ne sont pas tombées cette fois. Sens d'abord, construction ensuite, vérification finale.",
  },
} as const satisfies Partial<Record<GrammarStageId, GrammarLessonGuide>>;

export function getGrammarLessonGuide(
  stageId: GrammarStageId,
): GrammarLessonGuide | undefined {
  return GRAMMAR_LESSON_GUIDES[stageId as keyof typeof GRAMMAR_LESSON_GUIDES];
}
