import fs from 'node:fs';
import crypto from 'node:crypto';
const dir='artifacts/hangul-editorial-audit-2026-12-21';
const x=JSON.parse(fs.readFileSync(`${dir}/inventaire-effectif.json`,'utf8'));
const E='data/hangul/editorialOverrides.ts', C='data/hangul/curriculum.ts', A='data/hangul/assessment.ts', U='locales/fr/hangul.json';
const rows=[];
const files=new Map();
const read=f=>{if(!files.has(f))files.set(f,fs.readFileSync(f,'utf8'));return files.get(f)};
function line(f,needle){const pos=read(f).indexOf(needle);if(pos<0)throw Error(`Source introuvable ${f}: ${needle}`);return read(f).slice(0,pos).split('\n').length;}
function add(p,where,old,next,why,scope,source,needle){rows.push({id:`R${String(rows.length+1).padStart(2,'0')}`,p,where,old,next,why,scope,source,line:line(source,needle??JSON.stringify(old))});}
const moduleBy=id=>x.modules.find(m=>m.id===id);
function entity(kind,key){const [m,s,id]=key.split(':');const sc=moduleBy(m).scenes.find(v=>v.id===s);return kind==='scene'?sc:sc[kind==='card'?'cards':'questions'].find(v=>v.id===id)}
function over(p,kind,key,field,next,why,scope){add(p,`${key} · ${field}`,entity(kind,key)[field],next,why,scope??`${moduleBy(key.split(':')[0]).title} / ${key.split(':')[1]}`,E,JSON.stringify(key));}
function ui(p,key,next,why,scope){
  add(p,key,x.ui[key],next,why,scope,U);
  let pos=0;
  for(const part of key.split('.')){
    pos=read(U).indexOf(JSON.stringify(part)+':',pos);
    if(pos<0)throw Error(`Clé introuvable ${key}`);
    if(part!==key.split('.').at(-1))pos+=JSON.stringify(part).length+1;
  }
  rows.at(-1).line=read(U).slice(0,pos).split('\n').length;
}
function prompt(p,key,next,why){const old=entity('question',key).prompt;add(p,`${key} · prompt`,old,next,why,`${moduleBy(key.split(':')[0]).title} / ${key.split(':')[1]}`,C,JSON.stringify(old));}
function assess(p,id,field,next,why){const q=x.assessment.find(q=>q.id===id);add(p,`${id} · ${field}`,q[field],next,why,'Bilan : réussite et erreur',A,JSON.stringify(id));}

ui(1,'feedback.assemble.correct','Tu as trouvé le bon assemblage.','Cinq questions font reconnaître une voyelle composée, sans construire de bloc syllabique. Ce feedback est le seul commentaire pédagogique après une réussite du cours.','13 assemblages de cours et 3 du bilan. Cas décisifs : e-ae-shape, e-e-shape, e-oe-spelling, w-wae-shape, w-we-shape.');
ui(1,'feedback.layout.correct','Cours : afficher seulement « Bonne réponse ». Bilan : afficher « Bien vu », puis l’explication spécifique de la question, sans retour partagé de réussite layout.','Le bilan interroge une orthographe mémorisée, sans règle pour la déduire du son. Remplacer ce retour par « Tu as choisi la bonne réponse » répéterait le titre du cours. La suppression demande un ajustement du calcul et du rendu de teacherFeedback dans les deux composants : exclure seulement le cas correct && type === "layout", sans masquer les retours des autres types ni le feedback d’erreur layout du bilan (R04). Ne pas remplacer la traduction par une chaîne vide : resolveDisplayMessage refuse les messages vides.','7 questions layout des cours et 3 du bilan : assessment-layout-pyo, assessment-spelling-oegyo, assessment-spelling-segye. La clé de traduction reste la source du texte actuel ; sa suppression visuelle exige les adaptations de composants décrites, qui ne sont pas appliquées dans cet audit.');
rows.at(-1).changeKind='suppression avec ajustement du rendu';
rows.at(-1).relatedSources=[
 ['components/hangul/HangulLessonScreen.tsx',line('components/hangul/HangulLessonScreen.tsx','  const teacherFeedback = currentQuestion'),'calcul du retour'],
 ['components/hangul/HangulLessonScreen.tsx',line('components/hangul/HangulLessonScreen.tsx','                          {isCurrentAnswerCorrect ? ('),'rendu du retour de réussite après le titre'],
 ['app/(tabs)/hangul/assessment.tsx',line('app/(tabs)/hangul/assessment.tsx','  const teacherFeedback = current'),'calcul du retour'],
 ['app/(tabs)/hangul/assessment.tsx',line('app/(tabs)/hangul/assessment.tsx','                    <AppText script={uiScript} variant="bodyStrong">{teacherFeedback}</AppText>'),'rendu du retour entre le titre et l’explication'],
 ['lib/i18n/displayText.ts',line('lib/i18n/displayText.ts',"  if (typeof raw !== 'string' || !raw.trim())"),'contrainte de messages non vides à respecter, sans modifier cette validation']
];
ui(1,'feedback.batchim.incorrect','Vérifie le son final dans l’explication, puis compare les propositions.','Les trois tâches audio ne montrent pas de bloc comme support de question ; la syllabe apparaît seulement dans l’explication de correction. Orienter explicitement vers cette explication rend le conseil applicable à l’audio et à l’écrit.','6 questions batchim du bilan. Priorité aux audios assessment-final-guk, assessment-final-gan et assessment-final-gam. Non affiché après erreur dans les cours.');
ui(1,'feedback.layout.incorrect','Lis l’explication, puis compare les propositions.','Il n’existe pas de règle sonore permettant de retrouver à coup sûr 왜, 외교 ou 세계. L’explication est le support réellement affiché.','3 questions d’orthographe du bilan ; chaîne non rendue après erreur dans les cours.');
add(1,'Modèle d’explication des questions audio générées','Tu as entendu ${card.glyph}. ${card.explanation}','La syllabe entendue contient ${card.glyph}. ${card.explanation}','Pour ㄱ, l’audio joue 가 ; pour ㅏ, il joue 아. Le modèle actuel présente la lettre comme l’élément entendu isolément. Limiter le nouveau préfixe aux cartes consonant/vowel ; conserver le préfixe actuel pour la carte syllabique de block-audio. Étendre cette distinction aux dix consignes de voyelles à leur source commune dans curriculum.ts : proposition distincte R57.','28 questions inverses audio-to-character : 6 voyelles repères, 4 voyelles en y, 5 + 4 consonnes simples, 4 aspirées, 5 tendues. Affichage sur erreur seulement. Exemple : « La syllabe entendue contient ㄱ. … ». Le cas block-audio reste distinct : consigne « Écoute et choisis le bloc. », choix 아 / 오, réponse 오 et explication « Tu as entendu 오. … ». L’élève y choisit un bloc entier, pas la voyelle qu’il contient.',E,'? `Tu as entendu ${card.glyph}');
over(1,'card','hangul_vowels_compound:w-vowels:ui','explanation','Dans 희, ㅎ et ㅢ sont dans le même bloc. Ici, ㅢ se prononce comme ㅣ. Plus généralement, ㅢ se prononce comme ㅣ lorsqu’une consonne prononcée le précède dans le même bloc. Dans 의 au début d’un mot, passe de ㅡ à ㅣ dans une seule syllabe. La particule possessive 의 peut aussi se prononcer 에.','Part de l’exemple 희 avant de formuler la règle. « Consonne prononcée » exclut le ㅇ muet de 의 ; « dans le même bloc » exclut une consonne finale du bloc précédent amenée par liaison. Les deux autres contextes, 의 initial et particule possessive, restent explicités. [S1]');
over(1,'question','hangul_vowels_compound:w-vowels:w-ui-rule','explanation','Dans 희, ㅎ et ㅢ sont dans le même bloc. Ici, ㅢ se prononce comme ㅣ. Plus généralement, ㅢ se prononce comme ㅣ lorsqu’une consonne prononcée le précède dans le même bloc. Dans 의 au début d’un mot comme 의사, passe de ㅡ à ㅣ dans une seule syllabe. La particule possessive 의 peut aussi se prononcer 에.','Même progression exemple → règle que sur la carte R06. La condition reste limitée à une consonne prononcée qui précède ㅢ dans le même bloc. Les explications de 의 en début de mot et de la particule possessive sont conservées ; la réponse attendue reste « Comme particule de possession ». [S1]');
over(1,'scene','hangul_batchim:simple-final-spellings','description','Les seize lettres présentées ici peuvent s’écrire seules en bas d’un bloc. Quand ces syllabes sont prononcées isolément, on n’entend que sept sons finaux. Des lettres différentes peuvent donc produire le même son final.','Évite de classer ㄲ et ㅆ comme consonnes simples et de généraliser la neutralisation aux contextes de liaison. Le cours de liaison vient ensuite. [S2]');
const fg=entity('card','hangul_batchim:simple-final-spellings:fg-t').explanation;
over(1,'card','hangul_batchim:simple-final-spellings:fg-t','explanation',fg.replace('있다, être ou avoir','있다, être là ou avoir').replace('Chaque audio joue seulement la première syllabe. Malgré leurs écritures différentes, ces sept finales produisent le même son ㄷ : un t coupé.','Les audios font entendre chaque syllabe isolément. Dans cette lecture, les sept écritures correspondent au même son final, celui de ㄷ : un t coupé. Avec une syllabe suivante, la prononciation peut changer.'),'La portée isolée doit rester visible avec ㅎ : 놓다 n’est pas une simple juxtaposition du son final isolé et de 다. « Être là » évite de présenter 있다 comme la copule générale. La séparation par une ligne vide des exemples et du commentaire est conservée. [S2, S5]');
over(1,'card','hangul_consonants_basic:simple-b:r','explanation','Entre deux voyelles, ㄹ se prononce avec un bref contact de la pointe de la langue derrière les dents du haut. Ce n’est pas le r français. En fin de syllabe, il se rapproche d’un l.','« Un r très bref » peut faire conserver le r produit dans la gorge chez le débutant francophone. Donner le geste est plus sûr que l’équivalence d’une lettre latine. [S3, S4]');
over(1,'card','hangul_vowels_compound:w-vowels:wa','explanation','À l’écrit, ㅘ combine ㅗ et ㅏ. À l’oral, 와 se prononce en une seule syllabe, avec un son proche du début de « ouate ». Écoute, puis répète.','Sépare construction écrite et prononciation ; évite d’encourager une lecture o-a en deux syllabes. Le rapprochement français reste explicitement approximatif. [S6]');
over(1,'scene','hangul_vowels_basic:y-vowels','description','Un deuxième petit trait ajoute au début de la voyelle le son y de « yaourt ». Tu peux donc apprendre ces quatre voyelles par paires.','Identifie le son /j/ avec un mot français. Le nom de la lettre y ne suffit pas à un débutant. La définition sert ensuite à toutes les explications en y.');
for(const [id,next] of [['block-a','Bloc avec ㅏ'],['block-o','Bloc avec ㅗ']]){const k=`hangul_vowels_basic:blocks:${id}`;add(1,`${k} · label`,entity('card',k).label,next,'Le grand caractère affiché est une syllabe (아 ou 오), pas une voyelle isolée. L’explication conserve la règle verticale/horizontale.','Première découverte du bloc syllabique',C);}
over(1,'card','hangul_consonants_basic:simple-b:j','explanation','Pour prononcer ㅈ, bloque brièvement l’air, puis relâche-le avec peu de souffle. Le j de la romanisation n’est pas le j français : écoute 자, puis répète.','Le label J et l’aide j peuvent faire prononcer le j de « jour ». L’audio reste le modèle ; la distinction entre romanisation et son est explicite. [S3]');
over(1,'card','hangul_consonants_basic:aspirated:ch','explanation','ㅊ ressemble à ㅈ, avec un souffle plus marqué. Le ch de la romanisation ne se prononce pas comme dans « chat ». Compare 자 et 차.','Pour un francophone, CH peut faire omettre le début occlusif de cette consonne affriquée. La phrase conserve le contraste d’aspiration. [S3]');
for(const [id,glyph,letter,stop] of [['fs-clothes','옷','ㅅ','t'],['fs-flower','꽃','ㅊ','t'],['fs-outside','밖','ㄲ','k'],['fs-front','앞','ㅍ','p'],['fs-end','끝','ㅌ','t']]){
  const rep=stop==='t'?'ㄷ':stop==='k'?'ㄱ':'ㅂ';
  over(1,'question',`hangul_batchim:simple-final-spellings:${id}`,'explanation',`Dans ${glyph} prononcé seul, ${letter} se prononce comme ${rep} : un ${stop} final coupé.`,'Précise le contexte de la réponse sans changer le son attendu ; empêche d’appliquer automatiquement cette lecture à une liaison. [S2]');
}
assess(1,'assessment-final-nat','explanation','Quand on prononce 낮 seul, le ㅈ final se prononce comme ㄷ : un t final coupé.','Ajoute la restriction de contexte et un repère oral déjà enseigné. La distinction lettre/son est conservée. [S2]');
assess(1,'assessment-final-bakk','explanation','Dans 밖 prononcé seul, ㄲ se prononce comme ㄱ : un k final coupé.','Même borne de contexte, cohérente avec les cours et la liaison. [S2]');
assess(1,'assessment-final-ap','explanation','Dans 앞 prononcé seul, ㅍ se prononce comme ㅂ : un p final coupé.','Même borne de contexte ; la lettre ㅍ et le son de ㅂ restent distingués. [S2]');

ui(2,'lesson.remember','Bonne réponse : {{answer}}','Pour les choix audio, {{answer}} vaut A, B, C ou D selon le mélange. « À retenir : B » invite à mémoriser un repère temporaire. Le nouveau libellé identifie simplement la proposition attendue et reste naturel avec une lettre, une syllabe ou une phrase.','Toutes les erreurs des 130 exercices de cours, dont les 28 questions avec choix audio.');
ui(2,'assessment.remember','Bonne réponse : {{answer}}','Même libellé de correction que dans les cours. La variable reste intégralement conservée.','Toutes les erreurs du bilan.');
ui(2,'lesson.discoveryHint','Touche chaque carte pour la découvrir. Écoute les exemples proposés.','« Révèle » décrit le fonctionnement technique. Le geste est plus direct ; la formulation distingue la découverte de chaque carte et l’écoute des seuls exemples sonores proposés, puisque la carte ㅇ initial est muette.','Les 17 scènes ; pour la première scène, tenir compte de la carte muette ㅇ.');
ui(2,'lesson.listenCards','DÉCOUVRE LES {{count}} CARTES','Le déblocage dépend de la découverte par toucher, pas d’une écoute complète. La première scène compte une carte volontairement sans audio.','Bouton désactivé avant découverte de toutes les cartes, dans les 17 scènes.');
ui(2,'lesson.startStage','COMMENCER L’EXERCICE','Ce bouton ouvre les questions de la scène active, pas toute l’étape.','Bouton sous les cartes, quand la scène est découverte et sans session en cours.');
ui(2,'lesson.restartStage','RECOMMENCER L’EXERCICE','Même action de niveau exercice après validation ; évite de promettre une remise à zéro de l’étape.','Scène déjà validée.');
ui(2,'lesson.reviewStage','REVOIR L’EXERCICE','Même niveau de désignation que « Reprendre l’exercice ». L’usage courant concerne surtout une progression historique déjà complétée mais non validée.','Scène terminée à revoir ; branche de résultat non maîtrisé, non atteignable dans une nouvelle session normale.');
ui(2,'lesson.afterCorrectionScore','Score final : {{score}} / {{total}}','Le libellé est affiché aussi quand aucune correction n’a été nécessaire. Le score reste celui de la session terminée.','Tous les résultats de cours, avec ou sans tour de correction.');
ui(2,'assessment.description','12 questions, sans aide latine. Il te faut 11 bonnes réponses pour réussir.','« Dont la plupart sont nouvelles » peut signifier des notions non enseignées ou garantir une nouveauté absolue. La sélection privilégie seulement les questions absentes de la tentative précédente.','Introduction du bilan, avant et pendant les essais.');
ui(2,'assessment.failed','À CONSOLIDER','Les erreurs peuvent porter sur l’écriture ou l’assemblage, sans difficulté sonore. Le système ne pose pas un diagnostic global de sons mal maîtrisés.','Résultat du bilan de 0 à 10 bonnes réponses.');
ui(2,'assessment.failedDescription','Revois les lettres et les règles qui te posent encore problème, puis réessaie.','Le texte actuel suppose des sons ciblés et signalés, alors que le résultat ne montre pas de liste détaillée. Le conseil reste applicable à toutes les familles.','Échec du bilan ; résultats non diagnostiqués par distracteur.');
prompt(2,'hangul_vowels_basic:blocks:block-vertical','Où se place la consonne dans un bloc avec une voyelle verticale ?','« Devant une voyelle » suggère déjà une position à gauche alors que la disposition constitue la question.');
prompt(2,'hangul_vowels_basic:blocks:block-horizontal','Où se place la consonne dans un bloc avec une voyelle horizontale ?','Même précision ; la réponse attendue est « Au-dessus ».');
over(2,'question','hangul_batchim:cvc-structure:cvc-layout','explanation','Dans 강, le son final ng s’écrit ㅇ. L’arrière de la langue touche la partie souple à l’arrière du palais et l’air passe par le nez.','Distingue le son et son écriture et précise le lieu d’articulation de la nasale. Aucun distracteur particulier n’est attribué à l’élève. [S4]');
over(2,'question','hangul_batchim:cvc-structure:cvc-gak','explanation','Construis d’abord 가, puis ajoute ㄱ en bas du même bloc : tu obtiens 각. Ce ㄱ final est le batchim.','« Sous le bloc » peut laisser imaginer un ajout extérieur ; le batchim fait partie du même bloc syllabique.');
over(2,'question','hangul_batchim:batchim-reading:br-mul','explanation','Tu as entendu 물, avec un son final proche de l. 문 se termine par un son n ; 뭄, par un son m.','Remplace la « fermeture finale », vague pour une consonne latérale, par la comparaison des trois choix réels. Ne suppose pas lequel a été sélectionné.');
prompt(2,'hangul_batchim:liaison:link-final-k','Écoute 한국어 : quelle consonne de 국 se prononce avec 어 ?','Le son recherché se prononce à l’initiale de la syllabe suivante ; ce n’est plus le son final du mot entendu. On demande bien la consonne écrite ㄱ.');
over(2,'question','hangul_batchim:liaison:link-final-k','explanation','Dans 한국어, le ㄱ final de 국 se prononce au début de la syllabe suivante : 한국어 se lit 한구거.','Explique directement l’enchaînement sans expression vague comme « le son qui passe vers ».');
over(2,'card','hangul_vowels_compound:compound-reading:word-wae','explanation','왜 tient dans un seul bloc. Repère ㅙ : sa forme écrite la distingue de ㅚ et de ㅞ, dont les sons sont proches.','Le texte actuel compare grammaticalement le mot 왜 à « d’autres voyelles ». La comparaison doit porter sur ㅙ.');
over(2,'card','hangul_batchim:cvc-structure:l','explanation','Dans 갈, ㄹ se prononce comme un l en fin de syllabe. La pointe de la langue reste en contact derrière les dents du haut.','Un bloc écrit ne se termine pas dans le temps ; la syllabe prononcée, oui. Le geste est précisé. [S4]');
const fl=entity('card','hangul_batchim:simple-final-spellings:fg-l').explanation;
over(2,'card','hangul_batchim:simple-final-spellings:fg-l','explanation',fl.replace('Dans 달 et 물, ㄹ ferme la syllabe avec un son proche de l. La langue reste en contact à la fin du bloc.','Dans 달 et 물, ㄹ se prononce comme un l en fin de syllabe. La pointe de la langue reste en contact derrière les dents du haut.'),'Applique la distinction écrit/oral à la seconde source du même conseil. Conserve les exemples et la ligne vide. [S4]');
const fm=entity('card','hangul_batchim:simple-final-spellings:fg-m').explanation;
over(2,'card','hangul_batchim:simple-final-spellings:fg-m','explanation',fm.replace('Dans 밤 et 몸, ㅁ ferme la syllabe avec le son final m. Les lèvres restent fermées à la fin du bloc.','Dans 밤 et 몸, ㅁ se prononce m en fin de syllabe. Termine le son avec les lèvres fermées, sans ajouter de voyelle.'),'Même distinction écrit/oral, avec une action articulatoire concrète. Exemples et structure conservés.');
over(2,'card','hangul_vowels_basic:y-vowels:yu','explanation','ㅠ reprend le son « ou » de ㅜ, précédé du y de « yaourt ». Écoute 유, puis répète.','Utilise des repères français sans supposer la maîtrise de la prononciation anglaise de « you ».');
for(const [s,id,next] of [['simple-a','g','G/K simple'],['simple-a','d','D/T simple'],['simple-a','b','B/P simple'],['simple-b','j','J simple']]){const key=`hangul_consonants_basic:${s}:${id}`;add(2,`${key} · label`,entity('card',key).label,next,'« Simple » est la catégorie expliquée et comparée aux consonnes tendues et aspirées. « Doux » n’est pas défini. Les lettres latines restent des repères de romanisation, clarifiés dans les explications.','Cartes des consonnes simples',C);}
over(2,'scene','hangul_batchim:liaison','instruction','Écoute comment les syllabes s’enchaînent. Les finales à deux consonnes et les autres changements de prononciation ne sont pas étudiés ici.','« Seront abordés plus tard » promet un contenu absent des étapes Hangul suivantes (bilan puis lecture guidée). La nouvelle phrase conserve la limite de la leçon.');
ui(3,'assessment.best','Meilleur résultat : {{score}}/{{total}} · Tentatives : {{attempts}}','Supprime « tentative(s) » sans ajouter de logique de pluriel. Naturel pour 1 comme pour plusieurs essais ; variables conservées.','Introduction du bilan après au moins une tentative.');
over(3,'card','hangul_consonants_basic:simple-a:g','explanation','Pour prononcer ㄱ, le dos de la langue touche l’arrière du palais. Écoute 가, puis répète.','Supprime « son son » et précise le geste ; se propage aux explications des deux questions générées sur ㄱ. [S4]');
ui(3,'bridge.nextTitle','Pour aller plus loin','La seule continuation pédagogique proposée est la grammaire ; « Choisis la suite » suggère plusieurs parcours pédagogiques.','Fin de lecture guidée, avec retour à l’accueil également proposé.');
ui(3,'bridge.readings.r3.guide','사과 + 와 · 우유 + 를 · 먹어요 · complément d’objet + verbe','« Objets » peut être compris comme des choses. Les deux noms coordonnés forment ici le complément d’objet ; la lecture reste inchangée.','Quatrième phrase 사과와 우유를 먹어요.');

const vowelPrompt='Écoute, puis choisis le caractère entendu.';
const vowelAudioQuestions=x.modules.flatMap(m=>m.scenes.flatMap(s=>s.questions
  .filter(q=>q.type==='audio-to-character' && q.prompt===vowelPrompt)
  .map(q=>({module:m.id,scene:s.id,id:q.id,audio:q.audio,answer:q.answer}))));
if(vowelAudioQuestions.length!==10)throw Error('La consigne de voyelle doit couvrir exactement dix questions');
add(1,'Consigne audio des dix voyelles générées — complément de R05',vowelPrompt,'Écoute la syllabe, puis choisis la voyelle qu’elle contient.','La source exacte est la branche sans modèle consonantique de characterQuestions dans curriculum.ts (usesConsonantModelA faux), et non editorialOverrides.ts. Le son joué est une syllabe avec ㅇ initial muet ; la réponse demandée est sa voyelle. Une correction de cette source met à jour les dix exercices ci-dessous. Elle complète le retour d’erreur R05 sans modifier la consigne des consonnes ni celle de block-audio.','Blocs et voyelles / core-vowels : '+vowelAudioQuestions.filter(q=>q.scene==='core-vowels').map(q=>`${q.id} (${q.audio} → ${q.answer})`).join(' ; ')+'. Blocs et voyelles / y-vowels : '+vowelAudioQuestions.filter(q=>q.scene==='y-vowels').map(q=>`${q.id} (${q.audio} → ${q.answer})`).join(' ; ')+'. Les dix consignes sont actuellement affichées dans leur ancienne formulation, conservée dans l’inventaire.',C,JSON.stringify(vowelPrompt));
if(rows.at(-1).id!=='R57')throw Error('Préserver les références R01–R56 ; ajout attendu R57');

const cell=v=>String(v).replaceAll('|','\\|').replaceAll('\n','<br>');
const link=(f,n)=>`[${f}:${n}](/D:/k-app/${f}:${n})`;
const sources={
 S1:'[NIKL, règle de ㅢ](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=90&pageIndex=1&qna_seq=333083)',
 S2:'[Règles officielles des finales](https://www.law.go.kr/행정규칙/표준어규정), [commentaires du NIKL](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)',
 S3:'[NIKL, romanisation](https://www.korean.go.kr/front_eng/roman/roman_01.do)',
 S4:'[NIKL, formation des enseignants](https://www.korean.go.kr/common/download.do?c_file_name=71667217-29f9-41c8-92e9-e2f12b5b5657_0.pdf&file_path=etcData&o_file_name=사할린+한국어+교사+한국어+연수+교재.pdf)',
 S5:'[Dictionnaire officiel, 있다](https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=68797&nation=eng)',
 S6:'[NIKL, voyelles](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)'
};
const counts=x.modules.map(m=>`| ${m.title} | ${m.scenes.map(s=>s.title).join(' ; ')} | ${m.scenes.reduce((n,s)=>n+s.cards.length,0)} | ${m.scenes.reduce((n,s)=>n+s.questions.length,0)} |`).join('\n');
const family=[
['audio-to-character','34 + 6','Audio d’une syllabe, choix de lettre ou de bloc. Son et graphie distingués ; pas de paire ㅐ/ㅔ ou ㅙ/ㅚ/ㅞ à départager artificiellement à l’oreille. Retour d’erreur à clarifier (R05) et dix consignes de voyelles à préciser à leur source commune (R57). block-audio conserve sa demande de bloc entier.'],
['character-to-sound','28 + 0','Lettre affichée, 3 ou 4 extraits sonores repérés A/B/C/D. Il faut écouter une proposition avant de la choisir. Préserver les repères indépendants de la réponse et la précision « avec ㅏ » pour les consonnes.'],
['assemble','13 + 3','8 assemblages syllabiques et 5 voyelles composées dans les cours ; 3 blocs avec finale au bilan. Feedback de réussite corrigé à sa source (R01). Le feedback d’erreur du bilan convient à ses 3 blocs ; il n’apparaît pas sur les voyelles des cours.'],
['layout','7 + 3','Placement, rôle de ㅇ, conventions de lecture, graphies proches ; orthographe lexicale au bilan. R02 propose de supprimer le retour partagé de réussite dans les deux composants : titre seul dans les cours, titre puis explication spécifique au bilan. R04 corrige le retour d’erreur du bilan.'],
['read','26 + 12','Mots entendus, première syllabe, orthographe connue, règle de ㅢ et liaisons. Au bilan : 6 lectures audio et 6 liaisons écrites. Le conseil « Compare la lecture et l’écriture bloc par bloc » reste applicable aux deux.'],
['batchim','16 + 6','Finale entendue ou écrite, syllabe entière, mots aux finales communes et consonne de liaison. Au bilan : 3 visuels et 3 audios. Conseil d’erreur rendu compatible (R03).'],
['contrast','6 + 6','Consonnes simples/tendues/aspirées entendues avec ㅏ ; ㅅ/ㅆ également dans les cours. Le conseil tension/souffle est pertinent dans les 6 emplois réellement affichés après erreur au bilan.']
];
const notes={
'assessment-audio-yeo':'Conserver : y et lèvres non arrondies correspondent aux choix ㅕ/ㅓ/ㅛ.',
'assessment-audio-oe':'Conserver : 유 → ㅠ ; l’ancien identifiant oe n’est pas affiché.',
'assessment-audio-tta':'Conserver : série ㄷ/ㄸ/ㅌ, consonne tendue.',
'assessment-audio-cha':'Conserver : série ㅈ/ㅉ/ㅊ, consonne aspirée.',
'assessment-assemble-gwa':'Conserver contenu et réponse ; feedback R01. L’identifiant gwa n’est pas affiché.',
'assessment-assemble-byeo':'Conserver : 기차/기자/기카 et explication de la deuxième syllabe. Identifiant historique sans incidence.',
'assessment-layout-pyo':'Conserver le contenu ; feedbacks R02 et R04. Orthographe apprise, pas déduite du son.',
'assessment-read-noe':'Conserver : ㅂ se lie à 을 → 바블 ; les distracteurs portent sur la consonne.',
'assessment-read-podo':'Conserver : ㅍ aspiré initial et ㄷ dans la deuxième syllabe.',
'assessment-final-nat':'Explication à borner au mot isolé ; feedback R03.',
'assessment-final-guk':'Conserver contenu ; feedback R03 indispensable pour cet audio sans bloc affiché.',
'assessment-link-jibe':'Conserver : 문이 → 무니, malgré l’ancien identifiant jibe.',
'assessment-audio-eo':'Conserver : lèvres non arrondies, contraste avec 오.',
'assessment-audio-yo':'Conserver : y puis ㅗ, lèvres arrondies ; distracteurs ㅗ/ㅕ.',
'assessment-audio-u':'Conserver : lèvres arrondies, bouche plus fermée que pour ㅗ.',
'assessment-audio-eu':'Conserver : lèvres non arrondies et fermeture par rapport à ㅓ.',
'assessment-audio-kka':'Conserver : série ㄱ/ㄲ/ㅋ, consonne tendue.',
'assessment-audio-ba':'Conserver : consonne simple. Comparaison mentale à 파 déjà appris ; aucun second bouton pour 파 dans cet écran.',
'assessment-audio-da':'Conserver : consonne simple. Même réserve de disponibilité pour la comparaison mentale à 타.',
'assessment-audio-pa':'Conserver : série ㅂ/ㅃ/ㅍ, consonne aspirée.',
'assessment-assemble-dal':'Conserver contenu ; feedback R01. Le feedback d’erreur actuel convient à ce bloc.',
'assessment-assemble-gang':'Conserver contenu ; feedback R01. Initiale à gauche et finale en bas.',
'assessment-read-haru':'Conserver : la deuxième syllabe contient ㄹ et ㅜ ; les deux distracteurs sont couverts.',
'assessment-read-nabi':'Conserver : ㅂ dans la deuxième syllabe ; contrastes avec ㅁ et ㅍ.',
'assessment-read-appa':'Conserver : ㅃ tendu dans le deuxième bloc.',
'assessment-read-kkori':'Conserver : ㄲ tendu dans le premier bloc.',
'assessment-spelling-oegyo':'Conserver contenu ; feedbacks R02 et R04. Orthographe explicitement demandée.',
'assessment-spelling-segye':'Conserver contenu ; feedbacks R02 et R04. ㅔ et ㅖ identifiés correctement.',
'assessment-final-bakk':'Explication à borner au mot isolé ; feedback R03.',
'assessment-final-ap':'Explication à borner au mot isolé ; feedback R03.',
'assessment-final-gan':'Conserver contenu ; feedback R03 indispensable. Repères de langue et de nasalité utiles.',
'assessment-final-gam':'Conserver contenu ; feedback R03 indispensable. Lèvres fermées et air nasal utiles.',
'assessment-link-jibi':'Conserver : 집이 → 지비 ; feedback read applicable.',
'assessment-link-osi':'Conserver : 옷이 → 오시 ; ne pas appliquer mécaniquement le t de 옷 isolé.',
'assessment-link-dali':'Conserver : 달이 → 다리 ; changement de position de ㄹ correct.',
'assessment-link-meogeo':'Conserver : 먹어 → 머거 ; choix et explication cohérents.'
};
const stateNotes=`## États réellement disponibles et enchaînements

L’analyse suit les routes : accueil Hangul → 5 leçons → bilan → lecture guidée → grammaire. Les titres, sous-titres, boutons d’accès au prérequis, statut verrouillé, reprise, progression et retour ont été suivis dans les composants, sans lancer un parcours interactif sur appareil.

| État | Texte effectivement rendu | Vérification éditoriale |
|---|---|---|
| Leçon verrouillée | gateTitle, gateDescription avec titre de la leçon précédente, gateOpen | Tutoiement et titres substitués cohérents. |
| Carte non découverte / découverte | label et éventuelle aide latine ; invitation à toucher puis explication et lecture audio si disponible | La carte ㅇ initial est muette ; le déblocage repose sur la découverte, pas l’écoute terminée. Règle à refléter dans les boutons. |
| Aide latine active / inactive | Les seuls champs romanization se masquent ; labels et explications restent affichés | Ce bouton ne supprime pas tous les repères latins du cours : labels EO, G/K, etc. Les mentions de romanisation dans les textes restent présentes. Ce comportement est inventorié, sans demande de modifier la logique. |
| Cours avant réponse | Consigne, display éventuel, audio éventuel, choix mélangés | Avec choix audio : lecture et sélection sont séparées ; A/B/C/D désignent la position actuelle. |
| Cours : réponse correcte | « Bonne réponse » + feedback.TYPE.correct | Pas d’explication de question. Les retours assemble/layout doivent être exacts sans cette explication. |
| Cours : réponse incorrecte | « Mauvaise réponse » + lesson.remember + question.explanation effective | Le feedback.TYPE.incorrect est calculé mais **n’est pas rendu**. Les explications localisées proviennent de la banque actuelle après overrides. |
| Correction, reprise, erreur répétée | Questions manquées reposées, choix remélangés, compteur de la série courante | Pas de texte propre annonçant un tour de correction. Le compteur peut revenir à QUESTION 1 / 1 : c’est un manque d’orientation, pas une phrase existante à remplacer. Ajouter une annonce nécessiterait une décision d’interface ; aucune modification demandée ici. |
| Fin de cours sans erreur / après corrections | Premier score, score final, maîtrise à 85 % au premier passage ou acquis à consolider, puis possibilité de continuer | La validation de la scène exige finalement toutes les réponses corrigées. Le score final peut être parfait avec un premier score faible. « Après correction » est trompeur quand aucune correction n’a eu lieu. |
| Historique ancien | Score de premier passage non mesuré ; statut « à revoir » possible | Ne pas transformer une mesure inconnue en zéro. Conserver cette distinction. |
| Bilan verrouillé / prêt | Pré-requis manquant ou démarrage sans aide latine ; meilleur score et tentatives si présents | 12 questions par essai, issues de 12 groupes de 3. La banque de 36 est intégralement incluse dans l’audit. |
| Bilan : réponse correcte | « Bien vu » + feedback.TYPE.correct + explication | Retours et explications relus ensemble, pas seulement la réponse. |
| Bilan : réponse incorrecte | « À revoir » + feedback.TYPE.incorrect + assessment.remember + explication | Le conseil partagé doit convenir aux questions audio et écrites. Aucun diagnostic par distracteur n’est fourni. |
| Fin du bilan : 0–10 / 11–12 | Résultat à revoir / lecture réussie ; recommencer ou ouvrir la lecture guidée | Le seuil de 11/12 est cohérent avec le verrou de la lecture guidée. Une réussite acquise reste enregistrée après un essai ultérieur moins bon : l’accès peut donc rester ouvert. |
| Lecture guidée verrouillée / ouverte | Invitation à réussir le bilan ou 4 phrases avec segmentation et traduction | Traductions réellement utilisées : locales/fr/hangul.json, pas les champs français statiques de READINGS. « Je mange une pomme et je bois du lait » est bien le texte affiché ; ne pas corriger le vieux « … et du lait » du tableau inutilisé. |
| Accueil après lecture guidée | La lecture guidée peut rester « À continuer » | Aucun marquage de completed.hangul_bridge n’est effectué par bridge.tsx ni trouvé dans le flux audité. Les libellés de parcours entièrement terminé existent dans le code, mais ne sont pas démontrés atteignables par ce parcours normal. Ce point de progression dépasse une correction de texte. |
| Réponse partiellement correcte | Aucun état | Choix unique et comparaison stricte à answer. Un score global intermédiaire n’est pas une réponse partiellement correcte. |

Les champs lesson.resultTryAgain et la branche de résultat non validé sont présents dans le rendu, mais ne sont pas atteignables en fin d’une nouvelle session normale : advanceHangulQuiz répète les erreurs jusqu’à leur correction. Les statuts d’historique à revoir peuvent, eux, subsister. Cette distinction évite de présenter les chaînes de compatibilité comme un parcours courant.
`;
const out=[`# Audit éditorial français du module Hangul

État relu le 22 décembre 2026. Rapport de propositions uniquement : aucun fichier du module n’a été modifié.

Le module est globalement clair, cohérent dans le tutoiement et déjà prudent sur les sons sans équivalent français. Les corrections les plus utiles concernent les unités lettre/son/bloc, la portée des règles de finale, certains feedbacks partagés et les libellés de progression. Les formulations qui fonctionnent sont conservées.

Le rapport propose **${rows.length} changements localisés** : ${rows.filter(r=>r.p===1).length} pour éviter une interprétation pédagogique erronée, ${rows.filter(r=>r.p===2).length} pour clarifier la tâche et les repères, ${rows.filter(r=>r.p===3).length} pour alléger ou harmoniser le français. Ce total compte séparément les entrées éditoriales et les sources de consigne à corriger, même lorsqu’une même règle s’applique à plusieurs textes. Les points de rendu nécessaires à une même suppression restent dans sa fiche : R02 compte comme une proposition avec deux composants concernés. La consigne de voyelles constitue une source distincte du retour d’erreur R05 ; elle est ajoutée en R57 pour préserver les renvois R01–R56.

L’inventaire complet est fourni dans [inventaire-effectif.md](./inventaire-effectif.md), avec consigne, choix, réponse attendue et textes réellement affichés selon la réussite ou l’erreur. Le fichier [inventaire-effectif.json](./inventaire-effectif.json) conserve les données structurées et les valeurs antérieures aux overrides uniquement pour traçabilité, dans beforeOverrides. Ces anciennes valeurs ne servent pas à juger le texte affiché.

## Inventaire et provenance

| Leçon | Scènes couvertes | Cartes | Questions |
|---|---|---:|---:|
${counts}
| Bilan | Banque complète, 12 questions sélectionnées par essai | — | 36 |
| Lecture guidée | 4 phrases, segmentations et traductions | 4 phrases | — |

Total : **5 leçons, 17 scènes, 91 cartes, 130 exercices de cours, 36 questions de bilan, 144 clés d’interface inventoriées**. Les 144 clés ne sont pas toutes actives : les chaînes dormantes sont distinguées ci-dessous.

Sources :

- data/hangul/curriculum.ts : titres, labels, aides latines, consignes, choix et générateur characterQuestions.
- data/hangul/editorialOverrides.ts : descriptions et instructions des scènes, **les 91 explications de cartes**, explications spécifiques et modèles dynamiques des exercices. Ces valeurs écrasent les textes initiaux ; changer seulement curriculum.ts ne corrigerait pas une explication remplacée ici.
- data/hangul/assessment.ts : les 36 questions du bilan et les 12 groupes de sélection. Les overrides ne modifient pas cette banque.
- locales/fr/hangul.json : interface, retours par famille, corrections et lecture guidée. Le français de contenu est renvoyé tel quel par resolveContentText ; le catalogue japonais n’intervient pas en français.
- data/localized/hangulRegistry.ts, lib/i18n/hangulDisplay.ts et lib/i18n/displayText.ts : résolution des textes et variables ; construction du catalogue après application des mêmes overrides.
- components/hangul/HangulLessonScreen.tsx : découverte, aides, quiz, choix audio, correction et résultats des 5 leçons. HangulLessonChrome, HangulReplayButton et HangulAudioBadge : navigation et écoute partagées.
- app/(tabs)/hangul/index.tsx, assessment.tsx et bridge.tsx : accueil, bilan, lecture guidée ; les 5 routes de leçons appliquent les overrides puis réutilisent HangulLessonScreen.
- lib/hangulQuiz.ts et hooks/useHangulAudio.ts : états, reprises, mélange, correspondance texte/audio et absence de diagnostic de distracteur.

Deux sous-agents ont été mobilisés après l’inventaire, l’un pour les leçons et exemples, l’autre pour les exercices et retours. Leurs outils de lecture sont restés indisponibles ; le corpus effectif leur a donc été transmis directement. Les deux passes ont été rendues puis recoupées ici avec les fichiers et les conditions du rendu. La relecture des 28 explications reprises dans les questions générées est couverte par la passe des cartes et la vérification principale.
`,stateNotes,`## Vérification croisée par famille

Dans toutes les lignes ci-dessous, consigne, choix, réponse, retour correct, retour incorrect réellement rendu et explication ont été relus ensemble. Les sept types techniques ne correspondent pas toujours à une seule tâche pédagogique ; c’est la cause des défauts de feedback partagé.

| Type | Cours + bilan | Vérification |
|---|---:|---|
${family.map(r=>`| ${r.map(cell).join(' | ')} |`).join('\n')}

Le moteur ne connaît pas la nature de l’erreur choisie : il compare seulement la valeur sélectionnée avec answer, puis comptabilise les caractères concernés. Les reformulations spécifiques expliquent donc la réponse et comparent les choix disponibles ; elles ne disent jamais « tu as confondu X avec Y » sans preuve.

## Changements proposés, par effet sur l’apprentissage

Chaque fiche donne le **texte actuel effectif**, la source à corriger, le remplacement et son motif. Les lignes correspondent aux fichiers relus le 22 décembre. Pour les explications remplacées, la ligne vise l’entrée d’editorialOverrides.ts, même lorsqu’un texte semblable subsiste dans curriculum.ts. Les changements sur une carte alimentent aussi les explications générées qui la réutilisent ; ils ne changent ni caractères attendus, ni réponses, ni barème.
`];
for(const p of [1,2,3]){
  out.push(`### Priorité ${p} — ${p===1?'Éviter une interprétation pédagogique erronée':p===2?'Rendre la tâche et les repères plus clairs':'Alléger le français et harmoniser le ton'}\n`);
  for(const r of rows.filter(r=>r.p===p))out.push(`#### ${r.id} — ${r.where}\n\nSource : ${link(r.source,r.line)}.${r.relatedSources ? '\n\nSources du rendu et de sa validation, à consulter lors d’une future mise en œuvre :\n\n'+r.relatedSources.map(([f,n,label])=>`- ${link(f,n)} : ${label}.`).join('\n') : ''}\n\nActuel :\n\n> ${r.old.replaceAll('\n','\n> ')}\n\n${r.changeKind?'Résultat attendu — '+r.changeKind:'Remplacement'} :\n\n> ${r.next.replaceAll('\n','\n> ')}\n\nMotif : ${r.why}\n\nÉcrans concernés : ${r.scope}\n`);
}
out.push(`## Banque du bilan : contrôle des 36 questions

Toutes les réponses coréennes et tous les choix peuvent être conservés. Les références aux feedbacks renvoient à leur source commune ; elles ne demandent pas de dupliquer les changements dans chaque question. Les consignes et les explications intégrales de chacune des 36 questions figurent dans l’inventaire joint.

| # | Question et source | Support ; choix → réponse | Verdict après relecture de l’ensemble |
|---:|---|---|---|
${x.assessment.map((q,i)=>`| ${i+1} | ${q.id}<br>${link(A,line(A,JSON.stringify(q.id)))} | ${cell(q.audio?'Audio '+q.audio:q.display?'Écrit '+q.display:'Sans audio ni affichage séparé')} ; ${cell(q.options.map(o=>o.label).join(' / '))} → **${q.answer}** | ${cell(notes[q.id])} |`).join('\n')}

Les identifiants historiques assessment-audio-oe, assessment-assemble-gwa, assessment-assemble-byeo, assessment-layout-pyo, assessment-read-noe, assessment-final-guk et assessment-link-jibe ne décrivent parfois plus leur contenu actuel. Ce sont des identifiants techniques, pas des textes présentés à l’élève : aucun renommage n’est recommandé dans cet audit.

## Ce qui peut rester en l’état

- Le tutoiement, les verbes concrets (« lis », « écoute », « compare », « repère »), la décomposition des mots puis leur lecture entière. Les variantes « découpe », « décompose », « enchaîne » n’exigent pas d’uniformisation systématique.
- La présentation de ㅓ comme seulement proche du o de « porte », avec avertissement d’approximation ; la mise en garde contre le u français pour ㅜ et contre le eu français pour ㅡ. La mâchoire détendue et l’écoute donnent un objectif accessible sans promesse d’équivalence parfaite.
- Les comparaisons des aspirées avec une main devant la bouche, la distinction entre tension et volume et l’énoncé selon lequel les consonnes tendues ne sont pas simplement plus fortes.
- Les précautions sur les voyelles proches ㅐ/ㅔ, ㅒ/ㅖ et ㅙ/ㅚ/ㅞ. Les exercices orthographiques ne demandent pas de les départager à l’oreille. La possibilité de lire 계 comme 게 dans 세계 est fondée ; conserver cette nuance. [S6]
- Les exemples de liaison 먹어 → 머거, 집에 → 지베, 옷이 → 오시, 한국어 → 한구거 et ceux du bilan. Ne pas étendre cette première règle à tous les contextes, notamment aux finales doubles et aux autres changements phonétiques.
- Les traductions lexicales usuelles : « papillon », « chapeau », « train », « queue », « être salé », « riz cuit / repas », etc. La double traduction de 밤 reste un repère lexical acceptable à ce stade ; aucune nouvelle discrimination de longueur vocalique n’est demandée.
- La traduction **effectivement affichée** de 사과와 우유를 먹어요 : « Je mange une pomme et je bois du lait. » Elle rend la phrase naturelle en français. Le sujet est sous-entendu en coréen ; ce choix de personne est une traduction de contexte, pas une équivalence grammaticale de 먹어요 avec « je ».
- « Bonne réponse », « Mauvaise réponse », « Bien vu », « À revoir » : courts et exacts, sans encouragement mécanique ajouté. Les feedbacks read et contrast restent applicables à leurs formats réels.

## Chaînes dormantes et limites à ne pas confondre avec des défauts affichés

- lib/hangulFeedback.ts n’est importé par aucun écran Hangul. Ses variantes, par exemple « Repars du caractère et vérifie son son de référence », ne sont pas les textes utilisés ; ne pas y appliquer en premier les corrections de l’interface.
- feedback.character-to-sound.incorrect (« Regarde le caractère, puis réécoute son son. ») n’est pas rendu dans les parcours actuels : les cours masquent les feedbacks d’erreur par type, et le bilan n’a pas de character-to-sound. La maladresse est réelle dans le catalogue mais dormante. **Aucune proposition de changement visible n’est comptée pour cette chaîne.**
- feedback.assemble.incorrect (« Assemble la consonne et la voyelle, puis ajoute le batchim s’il y en a un. ») convient aux trois blocs du bilan. Son incompatibilité avec l’assemblage d’une voyelle ne se manifeste pas actuellement, car ce retour n’apparaît pas dans les cours. À réexaminer seulement si le rendu des erreurs de cours change.
- Les neuf clés sans référence de rendu actuelle identifiées dans ce périmètre : hub.level, hub.levelCount, hub.start, hub.review, hub.stepProgress, hub.after, hub.completedSubtitle, lesson.listen et common.back. Inventoriées, elles ne sont pas présentées comme des textes vus par l’élève.
- hub.journeyCompleted et hub.finishedSubtitle ont bien une référence dans la branche « parcours entièrement terminé » de index.tsx. Leur atteignabilité après la lecture guidée n’est pas établie, faute de marquage de cette dernière dans le flux actuel. Les distinguer des neuf clés sans référence.
- Les champs READINGS.guide/meaning de bridge.tsx sont statiques mais ne fournissent pas les textes français rendus ; les clés bridge.readings.r0 à r3 les remplacent à l’affichage.
- Pas d’indice progressif ni de correction rédigée par distracteur dans les formats actuels. Les indications de scène, explications de cartes, aides latines et explications après erreur sont les aides réellement disponibles. Il n’existe ni réponse libre, ni assemblage par glisser-déposer, ni réponse partielle.

## Variables, réemplois et garde-fous de rédaction

Les remplacements d’interface conservent exactement {{answer}}, {{count}}, {{score}}, {{total}} et {{attempts}} là où ils existent. Les modèles de titre et de navigation conservent {{title}} ; aucune correction ne les modifie. Les variables de compteur {{current}}, {{number}}, {{completed}}, {{level}} et les repères {{choice}} sont également laissés intacts.

Vérifications de valeurs : {{answer}} reçoit une lettre coréenne, un bloc, un mot, une formulation française ou un repère A/B/C/D ; « Bonne réponse : … » convient à chacun. {{count}} est utilisé ici avec 3 à 8 cartes ; le nouveau bouton reste naturel dans tous les cas disponibles. « Tentatives : 1 » et « Tentatives : 12 » évitent un pluriel bricolé. « Score final : 6 / 6 » et « Score final : 10 / 10 » restent vrais avec ou sans corrections ; le score inconnu de premier passage conserve son message distinct.

Pour le modèle R05, les deux variables card.glyph et card.explanation sont préservées. Les 28 valeurs jamo sont relues avec l’audio syllabique correspondant. R57 complète cette correction pour les dix consignes de voyelles issues de characterQuestions ; ces consignes ne comportent aucune variable. L’exception syllabique block-audio conserve sa consigne « Écoute et choisis le bloc. » et son explication « Tu as entendu 오. … », puisque l’élève y choisit un bloc entier. Les exemples des cartes fg-* gardent leurs retours à la ligne et la ligne vide : HangulLessonScreen sépare les exemples du commentaire avec split("\\n\\n").

R02 est une proposition de suppression de rendu, pas une nouvelle traduction ni une traduction vide. Après une future mise en œuvre, une réussite layout montrerait « Bonne réponse » seul dans les cours, et « Bien vu » suivi de l’explication spécifique dans le bilan. L’inventaire conserve le rendu actuel, dont « Tu as bien appliqué la règle. » ; aucun composant ni catalogue n’a été modifié.

Les remplacements conservent les caractères coréens attendus et les distinctions utiles : lettre écrite, son produit, bloc syllabique, consonne initiale et consonne finale. Aucune réponse attendue, aucun distracteur, aucune règle de progression n’est changé.

## Vérification et zones non vérifiées

Vérifications réalisées : extraction exécutée après applyHangulEditorialOverrides(), lecture des conditions JSX, des traductions et des modèles, recoupement des 166 questions avec leurs choix/réponses, des 91 cartes et des 4 lectures guidées. Les **45 tests existants passent** : 40 dans scripts/test-hangul-curriculum.mjs et 5 dans scripts/test-hangul-audio.mjs. Ils couvrent notamment les états de correction/reprise, les seuils, l’unicité des choix, la couverture des 36 questions, les repères audio et la résolution de tous les fichiers sonores utilisés. Les deux fichiers ont été exécutés avec node --test --test-isolation=none --experimental-strip-types.

L’audit est une vérification des textes résolus et des parcours **dans le code**, pas un compte rendu de manipulation complète de l’application sur téléphone. Le rendu visuel natif et la restitution par lecteur d’écran n’ont pas été testés. Aucun fichier audio n’a été écouté manuellement. Les correspondances audio/texte déclarées et la résolution des sources ont été contrôlées par les tests existants ; la qualité phonétique des enregistrements, leur débit réel et la bonne prononciation de chaque fichier restent hors vérification. La mention « écoute lente » du hub n’est donc ni certifiée ni déclarée erronée à partir du seul code : aucun réglage de ralentissement n’est défini dans le lecteur Hangul, mais les fichiers peuvent être enregistrés lentement.

Le manque d’annonce d’un tour de correction et les repères latins qui restent visibles malgré le bouton d’aide sont signalés comme limites du parcours, sans proposer silencieusement une modification de logique ou de structure. Aucune exhaustivité n’est revendiquée sur les autres modules de K-App ou sur leurs futures leçons de prononciation.

## Sources de vérification du coréen

- **S1** — [NIKL : 의 et portée de la règle de ㅢ](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=90&pageIndex=1&qna_seq=333083). La réduction liée à une initiale consonantique s’appuie sur l’écriture du bloc ; une consonne amenée par liaison ne suffit pas. La particule 의 admet aussi la réalisation 에.
- **S2** — [Règles officielles de prononciation, articles 8 à 13](https://www.law.go.kr/행정규칙/표준어규정). Sept sons finaux ; neutralisations en fin de mot ou devant consonne, avec traitement spécifique de ㅎ et liaisons devant une particule ou une terminaison vocalique. Ces règles justifient de borner les explications au mot isolé.
- **S3** — [NIKL : romanisation et catégories de consonnes](https://www.korean.go.kr/front_eng/roman/roman_01.do). j/jj/ch transcrivent des affriquées ; r/l et g/k sont des conventions de transcription dépendant du contexte. Elles ne constituent pas des instructions de lecture française.
- **S4** — [NIKL : manuel de formation des enseignants, tableau des lieux d’articulation](https://www.korean.go.kr/common/download.do?c_file_name=71667217-29f9-41c8-92e9-e2f12b5b5657_0.pdf&file_path=etcData&o_file_name=사할린+한국어+교사+한국어+연수+교재.pdf), tableau consonantique vers la page 125. ㄹ mobilise la pointe de la langue et la zone alvéolaire ; ㄱ et ㅇ, l’arrière de la langue et le voile du palais.
- **S5** — [Dictionnaire officiel du NIKL, 있다](https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=68797&nation=eng). Les sens de présence, existence et possession motivent « être là ou avoir » ; il ne s’agit pas d’une copule générale.
- **S6** — [NIKL : règles des voyelles, article 5 et commentaires](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002), et [précision sur 계 / 게](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=315441). Composition dans une seule syllabe ; variantes de ㅚ/ㅟ ; graphie 계 conservée même quand on entend 게.
`);
if(Object.keys(notes).length!==36 || x.assessment.some(q=>!notes[q.id]))throw Error('Matrice incomplète');
fs.writeFileSync(`${dir}/rapport-audit-editorial-hangul.md`,out.join('\n').replace(/\[(S\d(?:, S\d)*)\]/g,(_,ids)=>ids.split(', ').map(id=>sources[id]).join(' ; ')).replace(/^> $/gm,'>'));
fs.writeFileSync(`${dir}/propositions.json`,JSON.stringify(rows,null,2));
const watched=[E,C,A,U,'components/hangul/HangulLessonScreen.tsx','app/(tabs)/hangul/index.tsx','app/(tabs)/hangul/assessment.tsx','app/(tabs)/hangul/bridge.tsx'];
fs.writeFileSync(`${dir}/empreintes-sources.json`,JSON.stringify(Object.fromEntries(watched.map(f=>[f,crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')])),null,2));
console.log(`${rows.length} propositions : ${[1,2,3].map(p=>rows.filter(r=>r.p===p).length).join('/')} ; matrice : ${Object.keys(notes).length} questions`);
