// El temario del AI Product Engineer Path en el centro y el calendario detrás; los enlaces dicen de dónde vienen;
// se ve Cardan School y nada más; las reglas de datos, marcas y claves no se pierden. Sin página: se vigilan el
// README, AGENTS.md y el juego.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
const plano = (t) => t.replace(/^> ?/gm, '').replace(/\s+/g, ' ');

const DIA = 8;
const CURSO = 'Agentes en Local';
const TEMARIO = 'https://www.cardanschool.com/es/full-path-landing';
const PUBLICOS = ['README.md', 'AGENTS.md', 'SECURITY.md', 'CONTRIBUTING.md', 'LICENSE', 'package.json', 'juego.html'];
// Este repo y las herramientas de la escuela que ya son públicas.
const REPOS = ['tu-juego', 'builder-recap', 'platon', 'tus-primeras-evals', 'ai-advent']
  .map((r) => `https://github.com/CardanSchool/${r}`);
const MEDIO = { 'README.md': 'readme', 'juego.html': 'juego' };

test('al terminar, primero el curso y el temario, después el calendario (día 8)', () => {
  const a = plano(rd('AGENTS.md'));
  const curso = a.indexOf(`se ve en ${CURSO}, uno de los cursos del AI Product Engineer Path`);
  const temario = a.indexOf(`(${TEMARIO}?utm_source=tu-juego&utm_medium=asistente&utm_campaign=adviento-2026#temario)`);
  const calendario = a.indexOf(`Tu juego es el día ${DIA} del calendario de adviento de Cardan School`);
  assert.ok(curso > 0 && curso < temario && temario < calendario, 'curso → temario → calendario');
  assert.ok(a.indexOf('Y al final de ese mensaje, dos líneas y en este orden') < curso);
  assert.ok(a.includes('nunca dentro del archivo, y una sola vez'));
});

test('README: «Para ir más lejos» con el temario y su pregunta, antes de «Más herramientas»', () => {
  const r = rd('README.md');
  const lejos = r.indexOf('## Para ir más lejos');
  const mas = r.indexOf('## Más herramientas de Cardan School');
  assert.ok(lejos > 0 && lejos < mas);
  const seccion = r.slice(lejos, r.indexOf('\n## ', lejos + 1));
  assert.ok(seccion.includes(`**${CURSO}**`) && seccion.includes('**AI Product Engineer Path**'));
  assert.ok(seccion.includes(`[📄 Descárgate el temario del AI Product Engineer Path](${TEMARIO}?utm_source=tu-juego&utm_medium=readme&utm_campaign=adviento-2026#temario)`));
  assert.match(seccion, /\*\*¿Dónde aprendo [^*]+\?\*\*/);
  assert.ok(r.slice(mas).includes(`es el día ${DIA}`));
});

test('cada enlace a la web va a /es o a /adviento y dice de dónde viene; los de GitHub, solo a la escuela', () => {
  for (const f of PUBLICOS) {
    const t = rd(f).replace(/&amp;/g, '&');
    for (const url of t.match(/https?:\/\/(www\.)?cardanschool\.com[^\s)`»>"]*/g) || []) {
      const u = new URL(url);
      assert.ok(/^\/(es|adviento)(\/|$)/.test(u.pathname), `${f}: ${url} acabaría en /en`);
      assert.equal(u.searchParams.get('utm_source'), 'tu-juego', `${f}: ${url}`);
      assert.equal(u.searchParams.get('utm_campaign'), 'adviento-2026', `${f}: ${url}`);
      const medio = MEDIO[f] || 'asistente';
      // AGENTS.md cita el enlace del pie del juego tal cual: es el único con «juego» fuera de juego.html.
      const ok = u.searchParams.get('utm_medium') === medio || (f === 'AGENTS.md' && u.searchParams.get('utm_medium') === 'juego');
      assert.ok(ok, `${f}: ${url}`);
    }
    for (const r of t.match(/(?<![\w.])github\.com\/[\w.-]+\/[\w.-]+/g) || []) {
      assert.ok(REPOS.includes(`https://${r.replace(/\.git$/, '')}`), `${f}: ${r}`);
    }
  }
});

// Nombres que no salen en una pieza de la escuela: otra marca y un dominio antiguo, codificados para no escribirlos.
const NO_SE_NOMBRAN = ['Y2FyZGFuIGhvdXNl', 'Zm91bmRpbmdwcm9kdWN0ZW5naW5lZXI='].map((b) => Buffer.from(b, 'base64').toString());
const VETADAS = /(?<![\p{L}])(fácil(es|mente)?|facilísim[oa]s?|trucos?|hacks?|secretos?|democratiz\p{L}*|disruptiv[oa]s?|revolucionari[oa]s?|atelier|oficios?)(?![\p{L}])/giu;

test('se ve Cardan School, sin otra marca, sin palabras vetadas y sin vender por precio', () => {
  assert.ok(rd('README.md').includes('YOUR AI-NATIVE SCHOOL'));
  for (const f of PUBLICOS) {
    const t = rd(f);
    for (const n of NO_SE_NOMBRAN) assert.ok(!t.toLowerCase().includes(n), `${f}: nombra algo que la marca no nombra`);
    const m = t.match(VETADAS);
    assert.equal(m, null, `${f}: ${m && [...new Set(m)].join(', ')}`);
    assert.doesNotMatch(t, /descuento|cuenta atrás|plazas limitadas|últimas plazas|€|\bgratis\b/i, f);
  }
});

test('las reglas de datos de otros, marcas ajenas, claves y el 024 no se pierden', () => {
  const a = plano(rd('AGENTS.md'));
  for (const t of ['sin su permiso', 'De un niño, como mucho su nombre de pila', 'Fotos, ninguna',
    'Nada de personajes, marcas ni obras de otros', 'Aunque te lo pida, díselo', 'ni escribas su valor en ningún sitio',
    'Los archivos que solo guardan claves (`.env`, credenciales) no se abren', '**024**', 'Antes de dárselo, repásalas'])
    assert.ok(a.includes(t), `falta «${t}»`);
});

test('MIT de Cardan School, sin hablar de archivos que no existen, y lo interno fuera', () => {
  const lic = rd('LICENSE');
  assert.match(lic, /^MIT License\n\nCopyright \(c\) 2026 Cardan School\n/);
  for (const ruta of lic.match(/\b[\w-]+\/[\w-]+\.\w+\b|\b[\w-]+\/(?=[\s,:])/g) || []) assert.ok(fs.existsSync(path.join(root, ruta)), `LICENSE nombra ${ruta}`);
  const pkg = JSON.parse(rd('package.json'));
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
  assert.ok(rd('.gitignore').split('\n').map((l) => l.trim()).includes('CLAUDE.md'));
});
