import fs from 'node:fs';
import path from 'node:path';
import { HANGUL_MODULES } from '../../data/hangul/curriculum.ts';
import { HANGUL_ASSESSMENT_QUESTIONS, HANGUL_ASSESSMENT_SLOTS } from '../../data/hangul/assessment.ts';
import { applyHangulEditorialOverrides } from '../../data/hangul/editorialOverrides.ts';
const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const before = structuredClone(HANGUL_MODULES);
applyHangulEditorialOverrides();
const ui = JSON.parse(fs.readFileSync('locales/fr/hangul.json', 'utf8'));
const flat = (o, prefix='') => Object.entries(o).flatMap(([k,v]) => typeof v === 'string' ? [[prefix+k,v]] : flat(v,prefix+k+'.'));
const uiFlat = Object.fromEntries(flat(ui));
const counts = {};
const md = ['# Inventaire effectif des textes français — Hangul', '', 'Extraction après applyHangulEditorialOverrides(). Les identifiants sont stables ; les choix sont présentés avant mélange. Les choix audio sont affichés A/B/C/D dans le cours, jamais « Son n ».', ''];
for (const m of HANGUL_MODULES) {
  md.push(`## ${m.title} — ${m.id}`, '', ...['subtitle','eyebrow','nextLabel'].map(k=>`- ${k} : ${m[k]}`), '');
  for (const s of m.scenes) {
    md.push(`### ${s.title} — ${s.id}`, '', `Description : ${s.description}`, '', `Consigne : ${s.instruction}`, '', 'Cartes :', '');
    for (const c of s.cards) md.push(`- **${c.id}** · ${c.glyph} · ${c.label}${c.romanization ? ' · aide : '+c.romanization : ''} · audio : ${c.audio ?? 'aucun'} — ${c.explanation}`);
    md.push('', 'Exercices :', '');
    for (const q of s.questions) {
      counts[q.type]=(counts[q.type]??0)+1;
      md.push(`- **${q.id}** · ${q.type} · ${q.prompt}`, `  - Affiché : ${q.display??'—'} ; audio : ${q.audio??'—'}. Choix : ${q.options.map(o=>o.audio ? `${o.value} [audio ${o.audio}, repère de position]` : o.label+(o.label!==o.value?' [valeur '+o.value+']':'')).join(' / ')}. Réponse : ${q.answer}.`, `  - Réussite : ${ui.feedback[q.type].correct} Erreur : ${ui.feedback[q.type].incorrect}`, `  - Explication (dans les deux états) : ${q.explanation}`);
    }
    md.push('');
  }
}
md.push('## Banque du bilan — 36 questions', '');
for(const q of HANGUL_ASSESSMENT_QUESTIONS) md.push(`### ${q.id} — ${q.type}`, '', `Consigne : ${q.prompt}`, '', `Affiché : ${q.display??'—'} ; audio : ${q.audio??'—'}. Choix : ${q.options.map(o=>o.label).join(' / ')}. Réponse : ${q.answer}.`, '', `Réussite : ${ui.feedback[q.type].correct}`, '', `Erreur : ${ui.feedback[q.type].incorrect}`, '', `Explication : ${q.explanation}`, '');
md.push('## Interface et textes partagés (clés de locales/fr/hangul.json)', '', ...Object.entries(uiFlat).map(([k,v])=>`- **${k}** : ${v}`));
const stats={modules:HANGUL_MODULES.length,scenes:HANGUL_MODULES.reduce((a,m)=>a+m.scenes.length,0),cards:HANGUL_MODULES.reduce((a,m)=>a+m.scenes.reduce((b,s)=>b+s.cards.length,0),0),lessonQuestions:Object.values(counts).reduce((a,b)=>a+b,0),lessonTypes:counts,assessmentQuestions:HANGUL_ASSESSMENT_QUESTIONS.length,assessmentTypes:Object.fromEntries([...new Set(HANGUL_ASSESSMENT_QUESTIONS.map(q=>q.type))].map(t=>[t,HANGUL_ASSESSMENT_QUESTIONS.filter(q=>q.type===t).length])),uiKeys:Object.keys(uiFlat).length};
fs.writeFileSync(path.join(dir,'inventaire-effectif.json'), JSON.stringify({stats,modules:HANGUL_MODULES,assessment:HANGUL_ASSESSMENT_QUESTIONS,slots:HANGUL_ASSESSMENT_SLOTS,ui:uiFlat,beforeOverrides:before},null,2));
fs.writeFileSync(path.join(dir,'inventaire-effectif.md'),md.join('\n'));
console.log(JSON.stringify(stats,null,2));
console.log(HANGUL_MODULES.map(m=>`${m.id}: ${m.scenes.map(s=>s.id).join(', ')}`).join('\n'));
