import { HANGUL_MODULES } from "./curriculum.ts";

type SceneCopy = {
  description?: string;
  instruction?: string;
};

const SCENE_COPY: Record<string, SceneCopy> = {
  "hangul_vowels_basic:blocks": {
    description:
      "En coréen, les lettres se regroupent en blocs carrés. Chaque bloc représente une syllabe et contient au moins une consonne et une voyelle.",
    instruction:
      "Observe la forme de la voyelle : elle indique où placer la consonne. Utilise la romanisation seulement si tu en as besoin.",
  },
  "hangul_vowels_basic:core-vowels": {
    description:
      "Ces six voyelles sont la base du hangul. Apprends à reconnaître leur forme et leur son.",
    instruction:
      "Écoute chaque voyelle, puis répète. ㅓ (eo) se rapproche du o de « porte », sans être exactement le même son.",
  },
  "hangul_vowels_basic:y-vowels": {
    description:
      "Un deuxième petit trait ajoute un son y au début de la voyelle. Tu peux donc apprendre ces quatre voyelles par paires.",
    instruction:
      "Compare ㅏ/ㅑ, ㅓ/ㅕ, ㅗ/ㅛ et ㅜ/ㅠ. Observe les traits et écoute la différence.",
  },
  "hangul_consonants_basic:simple-a": {
    description:
      "Découvre cinq consonnes très fréquentes. Leurs sons ne correspondent pas toujours exactement aux lettres françaises.",
    instruction:
      "Observe chaque consonne, puis écoute-la avec ㅏ. Répète le son plutôt que de te fier uniquement à la romanisation.",
  },
  "hangul_consonants_basic:simple-b": {
    description:
      "Découvre les cinq autres consonnes simples, dont certaines changent de son selon leur position.",
    instruction:
      "Écoute surtout ㄹ. Retiens aussi que ㅇ est muet au début d’une syllabe et se prononce ng à la fin.",
  },
  "hangul_consonants_basic:aspirated": {
    description:
      "ㅋ, ㅌ, ㅍ et ㅊ ressemblent à ㄱ, ㄷ, ㅂ et ㅈ, mais se prononcent avec plus de souffle.",
    instruction:
      "Écoute, puis répète avec une main devant ta bouche. Tu devrais sentir davantage d’air en prononçant les consonnes aspirées.",
  },
  "hangul_consonants_basic:cv-reading": {
    description:
      "Tu sais maintenant assembler une consonne et une voyelle pour lire une syllabe. Entraîne-toi avec ces mots.",
    instruction: "Lis chaque syllabe, puis écoute et répète le mot.",
  },
  "hangul_consonants_tense:tense-letters": {
    description:
      "Les consonnes doubles se prononcent avec plus de tension et peu de souffle. Elles ne sont pas simplement plus fortes.",
    instruction:
      "Écoute le début de la syllabe, puis répète sans forcer ni ajouter de souffle.",
  },
  "hangul_consonants_tense:three-way": {
    description:
      "Quatre familles de consonnes existent sous trois formes : simple, tendue et aspirée. Compare leurs sons pour apprendre à les distinguer.",
    instruction:
      "Écoute 가/까/카, 다/따/타, 바/빠/파 et 자/짜/차. Concentre-toi sur la tension et le souffle au début de chaque syllabe.",
  },
  "hangul_consonants_tense:tense-reading": {
    description:
      "Entraîne-toi à reconnaître les consonnes tendues dans des mots formés avec les lettres déjà étudiées.",
    instruction:
      "Lis le mot, puis écoute et répète. Repère la syllabe qui contient la consonne double.",
  },
  "hangul_vowels_compound:e-vowels": {
    description:
      "En coréen moderne, ㅐ et ㅔ se prononcent souvent de la même façon, tout comme ㅒ et ㅖ. Apprends surtout à reconnaître leur écriture.",
    instruction:
      "Écoute les sons et mémorise la forme des voyelles. Ne cherche pas à distinguer ㅐ et ㅔ uniquement à l’oreille.",
  },
  "hangul_vowels_compound:w-vowels": {
    description:
      "Ces voyelles réunissent deux voyelles dans un même caractère. Certaines, comme ㅙ, ㅚ et ㅞ, se prononcent souvent de façon très proche.",
    instruction:
      "Repère les deux éléments de chaque voyelle, puis écoute le son. Retiens surtout leur écriture.",
  },
  "hangul_vowels_compound:compound-reading": {
    description:
      "Entraîne-toi à lire des mots contenant les voyelles composées. Tu connais déjà toutes les lettres nécessaires.",
    instruction:
      "Lis sans romanisation. Si tu hésites, repère la voyelle composée, puis relis le mot.",
  },
  "hangul_batchim:cvc-structure": {
    description:
      "Le batchim est la consonne finale d’une syllabe. Elle se place en bas du bloc, sous la consonne initiale et la voyelle.",
    instruction:
      "Forme d’abord 가, puis ajoute une consonne en dessous pour construire une syllabe avec un batchim.",
  },
  "hangul_batchim:simple-final-spellings": {
    description:
      "Seize consonnes finales simples correspondent à seulement sept sons. Des lettres différentes peuvent donc avoir le même son en fin de syllabe.",
    instruction:
      "Écoute les exemples et repère le son final de chaque syllabe. Retrouve ensuite les lettres qui partagent ce son.",
  },
  "hangul_batchim:batchim-reading": {
    description:
      "Entraîne-toi à lire des mots avec un batchim. La consonne en bas du bloc indique comment se termine la syllabe.",
    instruction:
      "Repère la consonne finale, lis le mot, puis découvre son sens.",
  },
  "hangul_batchim:liaison": {
    description:
      "Quand la syllabe suivante commence par ㅇ muet, la consonne finale précédente peut se lier à sa voyelle. C’est la liaison.",
    instruction:
      "Écoute comment les syllabes s’enchaînent. Les batchim doubles et les autres règles de prononciation seront abordés plus tard.",
  },
};

const CARD_EXPLANATIONS: Record<string, string> = {
  "hangul_vowels_basic:blocks:block-a":
    "Avec ㅏ, une voyelle verticale, ㅇ se place à gauche : 아. Les deux lettres forment une seule syllabe.",
  "hangul_vowels_basic:blocks:block-o":
    "Avec ㅗ, une voyelle horizontale, ㅇ se place au-dessus : 오.",
  "hangul_vowels_basic:blocks:guardian":
    "En début de syllabe, ㅇ ne se prononce pas. Il permet d’écrire une syllabe qui commence par une voyelle, comme 아.",
  "hangul_vowels_basic:core-vowels:a":
    "C’est un a bien ouvert, très proche du a de « ami ».",
  "hangul_vowels_basic:core-vowels:eo":
    "ㅓ se rapproche du o de « porte », mais n’a pas d’équivalent exact en français. Garde la mâchoire détendue et imite l’audio.",
  "hangul_vowels_basic:core-vowels:o":
    "Arrondis les lèvres pour produire ce o. Visuellement, le petit trait placé au-dessus te permet aussi de le distinguer rapidement.",
  "hangul_vowels_basic:core-vowels:u":
    "Le u de la romanisation se prononce « ou », comme dans « roue », et non comme le u français.",
  "hangul_vowels_basic:core-vowels:eu":
    "Prononce ㅡ avec la langue reculée et les lèvres non arrondies. Ce n’est pas le « eu » français : écoute et imite le son.",
  "hangul_vowels_basic:core-vowels:i":
    "C’est le repère le plus simple : un i clair, comme dans « idée ».",
  "hangul_vowels_basic:y-vowels:ya":
    "Pars de ㅏ et remarque le deuxième petit trait : il ajoute un départ en y. ㅑ se lit donc ya.",
  "hangul_vowels_basic:y-vowels:yeo":
    "ㅕ reprend le son de ㅓ en ajoutant un y au début.",
  "hangul_vowels_basic:y-vowels:yo":
    "Même logique avec ㅗ : le deuxième trait ajoute le départ en y. ㅛ se lit donc yo.",
  "hangul_vowels_basic:y-vowels:yu":
    "ㅜ devient ㅠ en ajoutant un y au début du son. Écoute 유, proche de « you » en anglais.",
  "hangul_vowels_basic:y-vowels:ai":
    "Lis le mot bloc par bloc : 아 puis 이. En les enchaînant naturellement, tu obtiens 아이.",
  "hangul_vowels_basic:y-vowels:oi":
    "Lis 오, puis 이. Enchaîne les deux syllabes sans ajouter de son : 오이.",
  "hangul_vowels_basic:y-vowels:uyu":
    "우유 se lit en deux temps : 우 puis 유. Le deuxième bloc te permet justement de retrouver la voyelle en y ㅠ.",
  "hangul_vowels_basic:y-vowels:yeou":
    "Décompose d’abord 여 + 우. Une fois les deux blocs reconnus, relis-les d’un seul mouvement : 여우.",

  "hangul_consonants_basic:simple-a:g":
    "Pour prononcer ㄱ, le dos de la langue touche le palais. Écoute 가 pour repérer son son.",
  "hangul_consonants_basic:simple-a:n":
    "Place la pointe de la langue derrière les dents du haut pour produire le son n.",
  "hangul_consonants_basic:simple-a:d":
    "La langue bloque brièvement l’air, puis le laisse passer. ㄷ se rapproche de d ou de t selon sa position.",
  "hangul_consonants_basic:simple-a:m":
    "Ferme les lèvres pour produire le son m, comme en français.",
  "hangul_consonants_basic:simple-a:b":
    "Ferme puis ouvre les lèvres avec peu de souffle. Écoute 바.",
  "hangul_consonants_basic:simple-b:r":
    "Entre deux voyelles, ㄹ se rapproche d’un r très bref, avec un léger contact de la langue. En fin de syllabe, il ressemble plutôt à un l.",
  "hangul_consonants_basic:simple-b:s":
    "ㅅ se prononce comme un s. Devant ㅣ ou une voyelle qui commence par y, son son se rapproche du « ch » français.",
  "hangul_consonants_basic:simple-b:j":
    "Pour prononcer ㅈ, bloque brièvement l’air, puis relâche-le avec peu de souffle. Écoute 자.",
  "hangul_consonants_basic:simple-b:h":
    "Laisse passer l’air pour produire le souffle de ㅎ. Écoute 하, puis répète.",
  "hangul_consonants_basic:aspirated:k":
    "ㅋ ressemble à ㄱ, avec plus de souffle. Compare les deux sons.",
  "hangul_consonants_basic:aspirated:t":
    "ㅌ ressemble à ㄷ, avec plus de souffle au début de la syllabe.",
  "hangul_consonants_basic:aspirated:p":
    "ㅍ ressemble à ㅂ. À l’ouverture des lèvres, laisse passer davantage d’air.",
  "hangul_consonants_basic:aspirated:ch":
    "ㅊ ressemble à ㅈ, avec un souffle plus marqué. Compare 자 et 차.",
  "hangul_consonants_basic:cv-reading:nabi":
    "Découpe d’abord 나 + 비. Une fois les deux blocs reconnus, lis-les ensemble : 나비.",
  "hangul_consonants_basic:cv-reading:moja":
    "Lis 모, puis 자. Enchaîne les deux syllabes pour lire 모자.",
  "hangul_consonants_basic:cv-reading:gicha":
    "Lis 기 puis 차. Le deuxième bloc est aussi une bonne occasion de retrouver le souffle de ㅊ dans un vrai mot.",
  "hangul_consonants_basic:cv-reading:bada":
    "Le mot se construit avec 바 + 다. Lis chaque bloc clairement, puis rapproche-les pour obtenir 바다.",
  "hangul_consonants_basic:cv-reading:haru":
    "하루 se décompose en 하 + 루. La deuxième syllabe te fait aussi revoir ㄹ entre deux voyelles.",

  "hangul_consonants_tense:tense-letters:kk":
    "ㄲ se prononce avec plus de tension que ㄱ et peu de souffle. Écoute le début de 까.",
  "hangul_consonants_tense:tense-letters:tt":
    "ㄸ se prononce avec plus de tension que ㄷ, sans le souffle marqué de ㅌ.",
  "hangul_consonants_tense:tense-letters:pp":
    "ㅃ se prononce avec les lèvres plus tendues que pour ㅂ et sans le souffle marqué de ㅍ.",
  "hangul_consonants_tense:tense-letters:ss":
    "ㅆ se prononce avec plus de tension que ㅅ. Ce n’est pas seulement un s plus fort : compare 싸 et 사.",
  "hangul_consonants_tense:tense-letters:jj":
    "ㅉ se prononce avec plus de tension que ㅈ et moins de souffle que ㅊ.",
  "hangul_consonants_tense:three-way:kg":
    "Compare 가 (simple), 까 (tendue) et 카 (aspirée). Écoute la tension et le souffle.",
  "hangul_consonants_tense:three-way:td":
    "Compare 다 (simple), 따 (tendue) et 타 (aspirée). Écoute la tension et le souffle.",
  "hangul_consonants_tense:three-way:pb":
    "Compare 바 (simple), 빠 (tendue) et 파 (aspirée). Écoute la tension et le souffle.",
  "hangul_consonants_tense:three-way:jch":
    "Compare 자 (simple), 짜 (tendue) et 차 (aspirée). Écoute la tension et le souffle.",
  "hangul_consonants_tense:tense-reading:kkori":
    "꼬리 se lit 꼬 + 리. Repère ㄲ au début du mot.",
  "hangul_consonants_tense:tense-reading:ttada":
    "따다 se lit 따 + 다. Le contraste entre ㄸ au début et ㄷ ensuite est justement ce qu’il faut écouter.",
  "hangul_consonants_tense:tense-reading:appa":
    "아빠 se découpe en 아 + 빠. La consonne tendue ㅃ apparaît au début du deuxième bloc.",
  "hangul_consonants_tense:tense-reading:ssada":
    "싸다 se lit 싸 + 다. La première syllabe contient ㅆ.",
  "hangul_consonants_tense:tense-reading:jjada":
    "짜다 se lit 짜 + 다. La première syllabe contient ㅉ.",

  "hangul_vowels_compound:e-vowels:ae":
    "ㅐ s’écrit comme ㅏ + ㅣ. Il se prononce souvent comme ㅔ : retiens son écriture.",
  "hangul_vowels_compound:e-vowels:e":
    "ㅔ s’écrit comme ㅓ + ㅣ. Sa prononciation est souvent identique à celle de ㅐ.",
  "hangul_vowels_compound:e-vowels:yae":
    "ㅒ s’écrit comme ㅑ + ㅣ. Il se prononce souvent comme ㅖ.",
  "hangul_vowels_compound:e-vowels:ye":
    "ㅖ s’écrit comme ㅕ + ㅣ. Sa prononciation est souvent proche de celle de ㅒ.",
  "hangul_vowels_compound:e-vowels:oe":
    "ㅚ se prononce très souvent « we » en coréen moderne. Retiens sa forme écrite : ㅗ + ㅣ.",
  "hangul_vowels_compound:w-vowels:wa":
    "ㅘ combine ㅗ et ㅏ. Écoute comment les deux sons s’enchaînent.",
  "hangul_vowels_compound:w-vowels:wae":
    "ㅙ combine ㅗ et ㅐ. Retiens sa forme, car son son est proche de celui de ㅚ et ㅞ.",
  "hangul_vowels_compound:w-vowels:wo":
    "ㅝ combine ㅜ et ㅓ. Observe les deux éléments, puis écoute le son.",
  "hangul_vowels_compound:w-vowels:we":
    "ㅞ combine ㅜ et ㅔ. Sa prononciation est souvent proche de celle de ㅙ et ㅚ.",
  "hangul_vowels_compound:w-vowels:wi":
    "ㅟ combine ㅜ et ㅣ. Sa prononciation se rapproche du mot français « oui ».",
  "hangul_vowels_compound:w-vowels:ui":
    "La prononciation de ㅢ dépend du contexte. Au début d’un mot, ㅡ glisse vers ㅣ. Après une consonne, le son est i. La particule 의 se prononce souvent é.",
  "hangul_vowels_compound:compound-reading:sagwa":
    "사과 se découpe en 사 + 과. Le deuxième bloc 과 te permet de reconnaître ㅘ dans un vrai mot.",
  "hangul_vowels_compound:compound-reading:uisa":
    "의사 commence par 의, qui contient ㅢ, puis se poursuit avec 사. Lis d’abord les deux blocs séparément avant de les enchaîner.",
  "hangul_vowels_compound:compound-reading:segye":
    "세계 se lit 세 + 계. Dans 계, ㅖ peut se prononcer comme ㅔ : tu peux entendre segye ou sege.",
  "hangul_vowels_compound:compound-reading:word-wae":
    "왜 tient dans un seul bloc et contient ㅙ. C’est justement l’orthographe qui te permet de le distinguer des autres voyelles au son proche.",
  "hangul_vowels_compound:compound-reading:oegyo":
    "외교 se décompose en 외 + 교. Le premier bloc contient ㅚ : reconnais d’abord sa forme avant de t’appuyer sur le son.",
  "hangul_vowels_compound:compound-reading:word-wi":
    "위 est un seul bloc construit avec ㅟ. Repère cette voyelle composée avant de lancer l’audio.",

  "hangul_batchim:cvc-structure:k":
    "Dans 각, ㄱ se prononce comme un k final coupé : arrête le son sans relâcher la langue ni ajouter de voyelle.",
  "hangul_batchim:cvc-structure:n":
    "Dans 간, ㄴ ferme directement la syllabe. La langue reste en position pour terminer le son n sans ajouter quoi que ce soit derrière.",
  "hangul_batchim:cvc-structure:t":
    "Dans 갇, ㄷ se prononce comme un t final coupé. Arrête le son sans relâcher la langue.",
  "hangul_batchim:cvc-structure:l":
    "Dans 갈, ㄹ ferme la syllabe avec une valeur proche de l. La langue reste en contact au moment où le bloc se termine.",
  "hangul_batchim:cvc-structure:m":
    "Dans 감, ㅁ ferme la syllabe en refermant les lèvres. Le m final fait vraiment partie du même bloc.",
  "hangul_batchim:cvc-structure:p":
    "Dans 갑, ㅂ se prononce comme un p final coupé. Ferme les lèvres sans les rouvrir pour relâcher le son.",
  "hangul_batchim:cvc-structure:ng":
    "Dans 강, ㅇ se prononce ng, comme à la fin du mot « parking ». Contrairement au ㅇ initial, il n’est pas muet.",
  "hangul_batchim:simple-final-spellings:fg-k":
    "ㄱ → 책 (livre)\nㄲ → 밖 (dehors)\nㅋ → 부엌 (cuisine)\n\nCes trois mots se terminent par le même son final ㄱ : un k coupé, sans relâchement.",
  "hangul_batchim:simple-final-spellings:fg-n":
    "ㄴ → 안 (intérieur)\n\nDans 안, ㄴ ferme la syllabe avec le son final n.",
  "hangul_batchim:simple-final-spellings:fg-t":
    "ㄷ → 닫 (닫다, fermer)\nㅅ → 옷 (vêtement)\nㅆ → 있 (있다, être ou avoir)\nㅈ → 늦 (늦다, être en retard)\nㅊ → 쫓 (쫓다, poursuivre)\nㅌ → 붙 (붙다, coller)\nㅎ → 놓 (놓다, poser)\n\nChaque audio joue seulement la première syllabe. Malgré leurs écritures différentes, ces sept finales produisent le même son ㄷ : un t coupé.",
  "hangul_batchim:simple-final-spellings:fg-l":
    "ㄹ → 달 (lune)\nㄹ → 물 (eau)\n\nDans 달 et 물, ㄹ ferme la syllabe avec un son proche de l. La langue reste en contact à la fin du bloc.",
  "hangul_batchim:simple-final-spellings:fg-m":
    "ㅁ → 밤 (nuit)\nㅁ → 몸 (corps)\n\nDans 밤 et 몸, ㅁ ferme la syllabe avec le son final m. Les lèvres restent fermées à la fin du bloc.",
  "hangul_batchim:simple-final-spellings:fg-p":
    "ㅂ → 밥 (riz cuit)\nㅍ → 잎 (feuille)\n\nDans 밥 et 잎, ㅂ et ㅍ produisent le même son final ㅂ : un p coupé, sans relâchement.",
  "hangul_batchim:simple-final-spellings:fg-ng":
    "ㅇ → 방 (chambre)\nㅇ → 공 (balle)\n\nDans 방 et 공, ㅇ ferme la syllabe avec le son final ng.",
  "hangul_batchim:batchim-reading:bap":
    "밥 se termine par ㅂ, qui se prononce comme un p final coupé.",
  "hangul_batchim:batchim-reading:jip":
    "집 se termine par ㅂ, qui se prononce comme un p final coupé.",
  "hangul_batchim:batchim-reading:mul":
    "물 se termine par ㄹ, qui se prononce comme un l.",
  "hangul_batchim:batchim-reading:bam":
    "밤 se termine par ㅁ : les lèvres se ferment sur le m final. Ce détail permet notamment de le distinguer de 밥.",
  "hangul_batchim:batchim-reading:mun":
    "문 se termine par ㄴ, qui se prononce n.",
  "hangul_batchim:batchim-reading:gang":
    "강 se termine par ㅇ, qui se prononce ng.",
  "hangul_batchim:batchim-reading:ot":
    "옷 s’écrit avec ㅅ à la fin, mais se prononce avec un t final coupé, comme ㄷ.",
  "hangul_batchim:liaison:meogeo":
    "Dans 먹어, ㄱ se lie à la voyelle de 어, car ㅇ est muet. On entend 머거.",
  "hangul_batchim:liaison:jibe":
    "Dans 집에, ㅂ se lie à la voyelle de 에. On entend 지베.",
  "hangul_batchim:liaison:osi":
    "Dans 옷이, ㅅ se lie à la voyelle de 이. On entend 오시.",
  "hangul_batchim:liaison:hangugeo":
    "Dans 한국어, ㄱ se lie à la voyelle de 어. On entend 한구거.",
};

const QUESTION_EXPLANATIONS: Record<string, string> = {
  "hangul_vowels_basic:blocks:block-vertical":
    "Avec une voyelle verticale, la consonne se place à gauche, comme dans 아.",
  "hangul_vowels_basic:blocks:block-horizontal":
    "Avec une voyelle horizontale, la consonne se place au-dessus, comme dans 오.",
  "hangul_vowels_basic:blocks:guardian-role":
    "Au début de 아, ㅇ est muet. Seule la voyelle ㅏ se prononce.",
  "hangul_vowels_basic:y-vowels:read-uyu":
    "우유 se lit 우 + 유. Le deuxième bloc contient ㅠ, la voyelle en y que tu viens de travailler.",
  "hangul_vowels_basic:y-vowels:read-yeou":
    "Tu as entendu 여우. La première syllabe contient ㅕ, et la seconde ㅜ, sans attaque en y.",

  "hangul_consonants_basic:cv-reading:cv-ga":
    "ㅏ est verticale : ㄱ se place à sa gauche, et les deux éléments forment le bloc 가.",
  "hangul_consonants_basic:cv-reading:cv-cha":
    "ㅊ + ㅏ donnent 차. Comme ㅏ est verticale, ㅊ reste à gauche du bloc.",
  "hangul_consonants_basic:cv-reading:cv-nabi":
    "Tu as entendu 나비 : 나 + 비.",
  "hangul_consonants_basic:cv-reading:cv-gicha":
    "Tu as entendu 기차. La deuxième syllabe commence par ㅊ, la consonne aspirée.",
  "hangul_consonants_basic:cv-reading:cv-layout":
    "Tu as entendu 누, avec la voyelle ㅜ. 노 contient ㅗ, 누 contient ㅜ et 뉴 contient ㅠ : écoute la voyelle pour distinguer ces trois syllabes.",
  "hangul_consonants_basic:cv-reading:cv-haru":
    "하루 se lit 하 + 루. Les deux syllabes utilisent uniquement les consonnes et voyelles déjà étudiées.",

  "hangul_consonants_tense:three-way:three-kka":
    "Tu as entendu 까. La consonne ㄲ est tendue.",
  "hangul_consonants_tense:three-way:three-ka":
    "Tu as entendu 카. Le souffle marqué correspond à ㅋ, la consonne aspirée.",
  "hangul_consonants_tense:three-way:three-da":
    "Tu as entendu 다, qui commence par ㄷ, la consonne simple.",
  "hangul_consonants_tense:three-way:three-ppa":
    "Tu as entendu 빠. La consonne ㅃ est tendue.",
  "hangul_consonants_tense:three-way:three-cha":
    "Tu as entendu 차. Le souffle marqué correspond à ㅊ, la consonne aspirée.",
  "hangul_consonants_tense:three-way:three-ssa":
    "Tu as entendu 싸. Le son plus tendu correspond à ㅆ.",
  "hangul_consonants_tense:tense-reading:tr-appa":
    "아빠 contient ㅃ au début de la deuxième syllabe, 빠.",
  "hangul_consonants_tense:tense-reading:tr-kkori":
    "Tu as entendu 꼬리, avec ㄲ tendu au début. 고리 commence par ㄱ simple, 꼬리 par ㄲ tendu et 코리 par ㅋ aspiré : écoute la différence de tension et de souffle.",
  "hangul_consonants_tense:tense-reading:tr-jja":
    "ㅉ + ㅏ forment 짜. La consonne tendue reste à gauche de la voyelle verticale ㅏ.",
  "hangul_consonants_tense:tense-reading:tr-ssada":
    "싸다 commence par 싸 : le premier bloc contient bien la consonne tendue ㅆ.",
  "hangul_consonants_tense:tense-reading:tr-ttada":
    "Tu as entendu 따다. Le premier bloc commence par ㄸ tendu, le second par ㄷ simple.",
  "hangul_consonants_tense:tense-reading:tr-jjada":
    "La première syllabe de 짜다 est 짜. C’est là que tu entends l’attaque tendue de ㅉ.",

  "hangul_vowels_compound:e-vowels:e-ae-shape":
    "ㅐ s’écrit comme ㅏ + ㅣ.",
  "hangul_vowels_compound:e-vowels:e-e-shape":
    "ㅔ reprend la forme de ㅓ avec ㅣ. La forme écrite est importante, car ㅐ et ㅔ sont souvent très proches à l’oral.",
  "hangul_vowels_compound:e-vowels:e-yae-shape":
    "얘 commence par un son y suivi d’un son proche de é. ㅐ n’a pas cette attaque en y.",
  "hangul_vowels_compound:e-vowels:e-ye-shape":
    "예 contient un son y suivi d’un son proche de é. Ne le confonds pas avec 에 ou 여.",
  "hangul_vowels_compound:w-vowels:w-wa-shape":
    "와 contient ㅘ : on entend un mouvement proche de wa, différent de 워 ou 오.",
  "hangul_vowels_compound:w-vowels:w-wae-shape":
    "ㅙ réunit ㅗ et ㅐ. Garde surtout cette construction écrite en tête lorsque plusieurs sons te paraissent proches.",
  "hangul_vowels_compound:w-vowels:w-wo-shape":
    "워 contient ㅝ : le son commence par un mouvement proche de w avant ㅓ.",
  "hangul_vowels_compound:w-vowels:w-we-shape":
    "ㅞ réunit ㅜ et ㅔ. Ici encore, l’orthographe est le repère le plus sûr.",
  "hangul_vowels_compound:w-vowels:w-wi-shape":
    "위 contient ㅟ, généralement proche de wi. Compare avec 의, 우 et 이.",
  "hangul_vowels_compound:w-vowels:w-ui-rule":
    "La particule de possession 의 peut se prononcer 에. En début de mot, 의 se lit autrement ; après une consonne, ㅢ se prononce ㅣ.",
  "hangul_vowels_compound:compound-reading:cr-sagwa":
    "사과 contient ㅘ dans le bloc 과. Décompose le mot en 사 + 과 pour retrouver la voyelle composée.",
  "hangul_vowels_compound:compound-reading:cr-uisa":
    "Tu as entendu 의사, qui se décompose en 의 + 사. 우사 commence par 우, avec ㅜ au lieu de ㅢ ; 의자 finit par 자, avec ㅈ au lieu de ㅅ. Écoute les deux syllabes avant de choisir.",
  "hangul_vowels_compound:compound-reading:cr-oe":
    "Le mot « diplomatie » s’écrit 외교. La première syllabe contient ㅚ. Les trois graphies ne peuvent pas toujours être distinguées à l’oreille.",
  "hangul_vowels_compound:compound-reading:cr-gwa":
    "ㅗ et ㅏ se réunissent en ㅘ. Avec ㄱ, on obtient 과.",
  "hangul_vowels_compound:compound-reading:cr-segye":
    "« Monde » s’écrit 세계. Le deuxième bloc contient ㅖ. Les sons proches ne suffisent pas à déterminer l’orthographe.",
  "hangul_vowels_compound:compound-reading:cr-wae":
    "« Pourquoi » s’écrit 왜 avec ㅙ. Les trois graphies peuvent se prononcer de façon très proche.",
  "hangul_vowels_compound:compound-reading:cr-ui":
    "Lorsque ㅢ suit une consonne dans le même bloc, il se prononce ㅣ : 희 se lit 히.",

  "hangul_batchim:cvc-structure:cvc-gak":
    "Construis d’abord 가, puis place le dernier ㄱ sous le bloc : il devient le batchim et tu obtiens 각.",
  "hangul_batchim:cvc-structure:cvc-gan":
    "Construis 가, puis ajoute ㄴ en bas. Ce ㄴ devient la finale du même bloc et forme 간.",
  "hangul_batchim:cvc-structure:cvc-layout":
    "Dans 강, tu entends la nasale finale ㅇ : le dos de la langue touche le palais, contrairement à ㄴ et ㅁ.",
  "hangul_batchim:cvc-structure:cvc-t":
    "Dans 갇, ㄷ se prononce comme un t final coupé.",
  "hangul_batchim:cvc-structure:cvc-ng":
    "Dans 간, tu entends ㄴ, une nasale formée avec la pointe de la langue. Pour ㅁ, ferme les lèvres ; pour ㅇ, utilise le dos de la langue.",
  "hangul_batchim:cvc-structure:cvc-p":
    "Dans l’audio 갑, tu entends le son p final, représenté par ㅂ, sans ajouter une nouvelle voyelle.",
  "hangul_batchim:cvc-structure:cvc-l":
    "Tu as entendu 갈, avec un son final proche de l. Compare avec n, m et ng.",
  "hangul_batchim:simple-final-spellings:fs-book":
    "Dans 각, tu entends ㄱ : un k final coupé.",
  "hangul_batchim:simple-final-spellings:fs-clothes":
    "Dans 옷, ㅅ se prononce comme ㄷ en fin de syllabe : un t coupé.",
  "hangul_batchim:simple-final-spellings:fs-flower":
    "Dans 꽃, ㅊ se prononce comme ㄷ en fin de syllabe : un t coupé.",
  "hangul_batchim:simple-final-spellings:fs-outside":
    "Dans 밖, ㄲ se prononce comme ㄱ en fin de syllabe : un k coupé.",
  "hangul_batchim:simple-final-spellings:fs-front":
    "Dans 앞, ㅍ se prononce comme ㅂ en fin de syllabe : un p coupé.",
  "hangul_batchim:simple-final-spellings:fs-end":
    "Dans 끝, ㅌ se prononce comme ㄷ en fin de syllabe : un t coupé.",
  "hangul_batchim:simple-final-spellings:fs-seven":
    "잎 et 밥 se terminent tous les deux par le son de ㅂ : un p final coupé. 옷 et 꽃 se terminent par le son de ㄷ, 밖 par ㄱ et 앞 par ㅂ.",
  "hangul_batchim:batchim-reading:br-bap":
    "밥 se termine par ㅂ. À l’oreille, concentre-toi sur la fermeture finale plutôt que sur le début du mot.",
  "hangul_batchim:batchim-reading:br-mul":
    "Le mot entendu est 물, qui se termine par ㄹ. Concentre-toi sur sa fermeture finale.",
  "hangul_batchim:batchim-reading:br-bam":
    "밤 se termine par ㅁ, une nasale lèvres fermées. 밥 s’arrête sur ㅂ ; 반 et 방 utilisent d’autres positions de la langue.",
  "hangul_batchim:batchim-reading:br-jip":
    "Dans l’audio 집, tu entends le son p final, représenté par ㅂ.",
  "hangul_batchim:batchim-reading:br-ot":
    "옷 s’écrit avec ㅅ, mais se termine par le son de ㄷ. La question porte sur le son, pas sur la lettre écrite.",
  "hangul_batchim:batchim-reading:br-mun":
    "문 se termine par ㄴ, donc par un son n. Le batchim est le dernier élément du bloc 문.",
  "hangul_batchim:batchim-reading:br-gang":
    "Dans 감, tu entends ㅁ : les lèvres restent fermées et l’air passe par le nez. Compare avec ㄴ et ㅇ.",
  "hangul_batchim:liaison:link-rule":
    "Dans 밥이, ㅇ est muet au début de 이 : le ㅂ final se rattache à la voyelle, ce qui donne 바비. Dans 밥도 et 밥만, la syllabe suivante commence par une consonne prononcée.",
  "hangul_batchim:liaison:link-jibe":
    "Dans 집에, le ㅂ final se rattache à 에. L’enchaînement se lit alors 지베.",
  "hangul_batchim:liaison:link-meogeo":
    "Dans 먹어, le ㄱ final se rattache à 어. La lecture liée devient 머거.",
  "hangul_batchim:liaison:link-osi":
    "Dans 옷이, le ㅅ final se rattache à 이. Cette liaison produit la lecture 오시.",
  "hangul_batchim:liaison:link-hangugeo":
    "Dans 한국어, le ㄱ de 국 se rattache à 어. C’est ce qui donne la lecture liée 한구거.",
  "hangul_batchim:liaison:link-final-k":
    "À l’écoute de 한국어, le son qui passe vers 어 vient du ㄱ final de 국. En liaison, 한국 + 어 s’enchaîne donc en 한구거.",
};

let applied = false;

export function applyHangulEditorialOverrides() {
  if (applied) return;
  applied = true;

  for (const module of HANGUL_MODULES) {
    for (const scene of module.scenes) {
      const sceneKey = `${module.id}:${scene.id}`;
      const copy = SCENE_COPY[sceneKey];
      if (copy?.description) scene.description = copy.description;
      if (copy?.instruction) scene.instruction = copy.instruction;

      for (const card of scene.cards) {
        const cardKey = `${sceneKey}:${card.id}`;
        const explanation = CARD_EXPLANATIONS[cardKey];
        if (explanation) card.explanation = explanation;
      }

      for (const question of scene.questions) {
        const questionKey = `${sceneKey}:${question.id}`;
        const explicitExplanation = QUESTION_EXPLANATIONS[questionKey];
        if (explicitExplanation) {
          question.explanation = explicitExplanation;
          continue;
        }

        if (question.id.endsWith("-visual") || question.id.endsWith("-audio")) {
          const card = scene.cards.find(
            (item) => item.glyph === question.answer,
          );
          if (!card) continue;
          question.explanation = question.id.endsWith("-audio")
            ? `Tu as entendu ${card.glyph}. ${card.explanation}`
            : `${card.glyph} : ${card.explanation}`;
        }
      }
    }
  }
}
