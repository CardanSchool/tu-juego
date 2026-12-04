// Las instrucciones: arranque, una pregunta cada vez, solo el bloque JUEGO, enlaces con su UTM y «Mejóralo tú».
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const plano = (t) => t.replace(/^> ?/gm, '').replace(/\s+/g, ' ');
const a = plano(rd('AGENTS.md'));
const ARRANQUE = 'Haz mi juego de parejas siguiendo github.com/CardanSchool/tu-juego';
const MEJORA = 'Quiero proponer una mejora a Tu juego';
const PREGUNTA = 'Tu juego es de código abierto. Si al usarlo has echado algo en falta, puedo ayudarte a proponer el cambio en GitHub: lo preparo contigo, te enseño exactamente qué se envía y no mando nada sin tu OK. Necesitas una cuenta de GitHub. ¿Quieres hacerlo o lo dejamos aquí?';

test('la frase de arranque es la misma en AGENTS.md y en el README', () => {
  assert.ok(a.includes(`«${ARRANQUE}»`));
  assert.ok(plano(rd('README.md')).includes(ARRANQUE));
});

test('la frase de mejora se reconoce arriba y se cuenta en README y CONTRIBUTING', () => {
  assert.ok(a.indexOf(`«${MEJORA}», ve directo a «Proponer una mejora»`) < a.indexOf('## 1. Lo que vale siempre'));
  for (const f of ['README.md', 'CONTRIBUTING.md']) assert.ok(plano(rd(f)).includes(MEJORA), f);
});

test('reglas que no se pueden perder', () => {
  for (const t of ['Una pregunta cada vez.', 'Si necesitas clonarlo, hazlo en una carpeta temporal nueva', 'Tú no lo programas: solo escribes sus cartas', 'cambia solo el bloque `JUEGO`',
    'no te inventes otro juego', 'no lo inventes', 'No generas, buscas ni pides imágenes', 'Si ya existe, no lo pises',
    'Nunca pidas ni guardes claves', 'Lo suyo no viaja.', 'ninguna carta valga para dos parejas'])
    assert.ok(a.includes(t), `falta «${t}»`);
});

test('la pregunta de mejora va una vez, después de entregar y antes de las dos líneas', () => {
  assert.equal(a.split(PREGUNTA).length - 1, 1);
  const p = a.indexOf(PREGUNTA);
  assert.ok(a.indexOf('Último mensaje') < p && p < a.indexOf('Y al final de ese mensaje, dos líneas'));
});

test('las líneas del temario y del día 8, con la UTM de un asistente', () => {
  assert.ok(a.includes('Tu juego es el día 8 del calendario de adviento de Cardan School'));
  assert.ok(a.includes('Hasta el 25 de diciembre de 2026') && a.includes('Desde el 26 de diciembre de 2026'));
  const urls = a.match(/https:\/\/www\.cardanschool\.com[^\s)`»]*/g);
  assert.ok(urls.length >= 4);
  for (const url of urls) {
    const u = new URL(url);
    assert.equal(u.searchParams.get('utm_source'), 'tu-juego', url);
    assert.equal(u.searchParams.get('utm_campaign'), 'adviento-2026', url);
    assert.ok(['asistente', 'juego'].includes(u.searchParams.get('utm_medium')), url);
  }
});

test('lo que AGENTS.md promete del archivo lo cumple juego.html', () => {
  const html = rd('juego.html');
  assert.ok(a.includes('16 KB como mucho') && Buffer.byteLength(html) <= 16 * 1024);
  assert.ok(a.includes('Hecho con Tu juego · Cardan School · www.cardanschool.com') && html.includes('Hecho con Tu juego · Cardan School · '));
  assert.ok(a.includes('De 2 a 12 parejas') && html.includes('const MIN = 2, MAX = 12, LARGO = 60;'));
});
