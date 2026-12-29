// Monta as páginas publicadas dos esportes e do /comecar/ a partir de UMA fonte:
//   _fonte/pt/<caminho>/index.html  — a estrutura e o português (gera-paginas.sh; o futebol e o comecar à mão)
//   _fonte/textos.js                — o inglês e o espanhol de cada chave data-t
//   _fonte/zh.json                  — o chinês simplificado de cada chave, e os nomes dos esportes nas 4 línguas
// Saída: <caminho>/index.html com o HTML base em INGLÊS (o que os robôs e as IAs leem) e esportes/pagina.js com as
// quatro línguas, trocadas pelo seletor (a escolha fica em esd.l; sem escolha, a língua do navegador; o resto, inglês).
// Uso (na raiz do repositório): node _fonte/monta.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const F = (...p) => join(RAIZ, '_fonte', ...p);
const LS = ['pt', 'en', 'es', 'zh'];
const HL = { pt: 'pt-BR', en: 'en', es: 'es', zh: 'zh-Hans' };

const js = readFileSync(F('textos.js'), 'utf8');
const { C, P } = new Function(js + '; return { C, P };')();
const ZH = JSON.parse(readFileSync(F('zh.json'), 'utf8'));
C.zh = ZH.C; for (const k in ZH.P) { if (!P[k]) throw new Error('página sem en/es: ' + k); P[k].zh = ZH.P[k]; }
// os nomes dos esportes no menu "Outros esportes": chave n_<slug>
const NOMES = ZH.NOMES;
for (const [i, l] of LS.entries()) { C[l] = C[l] || {}; for (const s in NOMES) C[l]['n_' + s] = NOMES[s][i]; }
// rótulos de acessibilidade (data-ta = aria-label) e do link para o guia das IAs
const ROT = { lang: ['Idioma', 'Language', 'Idioma', '语言'], guia_ia: ['Guia para IAs', 'Guide for AIs', 'Guía para IAs', 'AI 指南'] };
for (const [i, l] of LS.entries()) for (const k in ROT) C[l]['_' + k] = ROT[k][i];

const paginas = [...readdirSync(F('pt', 'esportes')).map((s) => 'esportes/' + s), 'comecar'];
const erros = [];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (s) => esc(s).replace(/"/g, '&quot;');
const des = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

// um texto de uma chave, numa língua: a da página, depois a comum
const tx = (pg, l, k) => (P[pg] && P[pg][l] && P[pg][l][k]) ?? C[l][k];

// monta uma página numa língua (hoje só 'en' é publicada; as outras ficam prontas para /pt/, /es/, /zh/)
function monta(cam, h, l) {
  const pg = (h.match(/<body data-p="([^"]+)"/) || [])[1];
  if (!pg) throw new Error('sem data-p: ' + cam);
  const d = (k) => { const v = l === 'pt' ? PT[pg][k] : tx(pg, l, k); if (v == null) erros.push(`${cam} ${l} ${k}`); return v ?? ''; };
  // os nomes do menu ganham chave
  h = h.replace(/<a href="((?:\.\.\/)+(?:esportes\/)?)([a-z-]+)\/">([^<]*)<\/a>/g, (m, pre, s, no) => NOMES[s] ? `<a href="${pre}${s}/" data-t="n_${s}">${no}</a>` : m);
  h = h.replace(/<nav class="ou" aria-label="Esportes">/g, '<nav class="ou" aria-label="Esportes" data-ta="esps">').replace(/<nav class="ou" aria-label="Guias">/g, '<nav class="ou" aria-label="Guias" data-ta="guias">');
  if (l === 'pt') return h;
  // o texto de cada data-t
  h = h.replace(/<(\w+)([^>]*?) data-t="([A-Za-z0-9_]+)"([^>]*)>([^<]*)<\/\1>/g, (m, tg, a1, k, a2) => `<${tg}${a1} data-t="${k}"${a2}>${esc(d(k))}</${tg}>`);
  h = h.replace(/ aria-label="[^"]*" data-ta="([a-z_]+)"/g, (m, k) => ` aria-label="${attr(d(k))}" data-ta="${k}"`);
  // a cabeça
  const h1 = d('h1'), sub = d('sub');
  h = h.replace(/<html lang="[^"]*">/, `<html lang="${HL[l]}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(h1)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${attr(sub)}">`)
    .replace(/title="Guia para IAs"/, `title="${attr(C[l]._guia_ia)}"`)
    .replace(/<select id="lang" aria-label="[^"]*">[\s\S]*?<\/select>/, `<select id="lang" aria-label="${attr(C[l]._lang)}"><option value="en">EN</option><option value="pt">PT</option><option value="es">ES</option><option value="zh" lang="zh-Hans">中文</option></select>`);
  // os dados estruturados na mesma língua da página
  h = h.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (m, j) => {
    const o = JSON.parse(j); o.name = h1; o.inLanguage = HL[l];
    if (o['@type'] === 'HowTo') o.step = o.step.map((s, i) => ({ ...s, name: d(`p${i + 1}t`), text: d(`p${i + 1}`) }));
    return `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
  });
  // o rodapé fixo ("© 2026 ... <span data-t=dir>") já sai pela chave dir
  const sobra = [...h.matchAll(/>([^<>]*[ãõçâêôáéíóú][^<>]*)</gi)].map((x) => x[1].trim()).filter((x) => x && !/^(Futsal|MMA|eSports)$/.test(x));
  if (sobra.length) erros.push(`${cam} ${l} português sobrando: ${sobra.slice(0, 3).join(' | ')}`);
  return h;
}

// 1) o português de cada página sai do HTML da fonte
const PT = {}, FONTE = {};
for (const cam of paginas) {
  const h = readFileSync(F('pt', cam, 'index.html'), 'utf8'); FONTE[cam] = h;
  const pg = h.match(/<body data-p="([^"]+)"/)[1]; PT[pg] = {};
  for (const [, , , k, , v] of h.matchAll(/<(\w+)([^>]*?) data-t="([A-Za-z0-9_]+)"([^>]*)>([^<]*)<\/\1>/g)) PT[pg][k] = des(v);
  for (const s in NOMES) PT[pg]['n_' + s] = NOMES[s][0];
  PT[pg].esps = 'Esportes'; PT[pg]._lang = ROT.lang[0];
}
// a chave esps e guias também servem de aria-label nas outras línguas
for (const l of ['en', 'es', 'zh']) C[l].esps = C[l].esps || C[l].outros;

// 2) as páginas publicadas: o inglês
for (const cam of paginas) {
  if (!existsSync(join(RAIZ, cam))) throw new Error('sem pasta publicada: ' + cam);
  writeFileSync(join(RAIZ, cam, 'index.html'), monta(cam, FONTE[cam], 'en'));
}

// 3) o pagina.js: as quatro línguas de cada chave, por página
// o comum (C) vai uma vez; em cada página só o que é dela ou difere do comum
const comum = Object.fromEntries(LS.map((l) => [l, {}])), dic = {};
for (const pg in PT) for (const k in PT[pg]) if (k in C.en && !(k in comum.pt)) comum.pt[k] = PT[pg][k];
for (const l of ['en', 'es', 'zh']) for (const k in comum.pt) comum[l][k] = C[l][k];
for (const pg in PT) {
  dic[pg] = {};
  for (const l of LS) {
    const o = {};
    for (const k of Object.keys(PT[pg])) {
      const v = l === 'pt' ? PT[pg][k] : tx(pg, l, k);
      if (v == null) erros.push(`pagina.js ${pg} ${l} ${k}`); else if (comum[l][k] !== v) o[k] = v;
    }
    dic[pg][l] = o;
  }
}
const run = `// GERADO por _fonte/monta.mjs — não editar à mão: os textos ficam em _fonte/ (pt no HTML da fonte, en e es em
// textos.js, zh em zh.json). O HTML publicado vem em inglês; aqui ficam as quatro línguas de cada página.
{
const C = ${JSON.stringify(comum)};
const D = ${JSON.stringify(dic)};
const HL = ${JSON.stringify(HL)};
const $ = (i) => document.getElementById(i), pg = document.body.dataset.p, LS = ['en', 'pt', 'es', 'zh'];
const padrao = () => { const n = String(navigator.language || 'en').toLowerCase(); return n.startsWith('pt') ? 'pt' : n.startsWith('es') ? 'es' : n.startsWith('zh') ? 'zh' : 'en'; };
let L = null; try { L = JSON.parse(localStorage.getItem('esd.l')); } catch {}
const q0 = new URLSearchParams(location.search).get('lang'); if (LS.includes(q0)) L = q0;
if (!LS.includes(L)) L = padrao();
const troca = () => {
  const d = { ...C[L], ...((D[pg] && D[pg][L]) || {}) };
  document.documentElement.lang = HL[L]; $('lang').value = L;
  document.querySelectorAll('[data-t]').forEach((e) => { const v = d[e.dataset.t]; if (v != null) e.textContent = v; });
  document.querySelectorAll('[data-ta]').forEach((e) => { const v = d[e.dataset.ta]; if (v != null) e.setAttribute('aria-label', v); });
  if (d._lang) $('lang').setAttribute('aria-label', d._lang);
  if (d.h1) document.title = d.h1;
};
$('lang').onchange = () => { L = $('lang').value; try { localStorage.setItem('esd.l', JSON.stringify(L)); } catch {} troca(); };
troca();
}
`;
writeFileSync(join(RAIZ, 'esportes', 'pagina.js'), run);
if (erros.length) { console.error('ERROS', erros.length); for (const e of erros.slice(0, 40)) console.error(' ', e); process.exit(1); }
console.log('ok', paginas.length, 'páginas,', Object.keys(PT).length, 'dicionários');
