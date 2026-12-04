// El juego: un solo archivo pequeño, sin nada de internet, que dibuja lo de la persona como texto y se juega bien.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'juego.html'), 'utf8');
const script = html.slice(html.indexOf('<script>') + 8, html.indexOf('</script>'));
const logica = script.slice(script.indexOf('// <logica>'), script.indexOf('// </logica>'));
const bloque = script.slice(script.indexOf('const JUEGO'), script.indexOf('// <logica>'));
const L = new Function(`${bloque}\n${logica}\nreturn { JUEGO, MIN, MAX, LARGO, normalizar, repartir, nuevo, pulsar, tapar, columnas, reloj, esEmoji };`)();
const ENLACE = 'https://www.cardanschool.com/es?utm_source=tu-juego&amp;utm_medium=juego&amp;utm_campaign=adviento-2026';

test('cabe entero en una respuesta de chat: 16 KB como mucho', () => {
  assert.ok(Buffer.byteLength(html) <= 16 * 1024, `${Buffer.byteLength(html)} bytes`);
});

test('no carga nada de internet y su único enlace es el del pie', () => {
  const urls = html.match(/https?:\/\/[^\s"'<>)]+/g) || [];
  assert.deepEqual(urls, [ENLACE]);
  for (const t of ['<link', 'src=', 'fetch(', 'XMLHttpRequest', 'import(', '@import', 'WebSocket', 'sendBeacon'])
    assert.ok(!html.includes(t), `no debe llevar ${t}`);
});

test('lo que escribe la persona va como texto, nunca como HTML', () => {
  for (const t of ['innerHTML', 'outerHTML', 'insertAdjacentHTML', 'document.write', 'eval('])
    assert.ok(!script.includes(t), `no debe usar ${t}`);
  assert.ok(script.includes('cara.textContent = carta.texto'));
});

test('el bloque JUEGO va al principio del script, con el ejemplo de 2 a 12 parejas', () => {
  assert.ok(script.trimStart().startsWith('// Tus cartas.'));
  assert.ok(script.indexOf('const JUEGO') < script.indexOf('// <logica>'));
  const n = L.normalizar(L.JUEGO).parejas.length;
  assert.ok(n >= L.MIN && n <= L.MAX);
});

test('el pie lleva el crédito tal cual', () => {
  assert.ok(html.includes(`Hecho con Tu juego · Cardan School · <a href="${ENLACE}">www.cardanschool.com</a>`));
});

test('normalizar: iguales o distintas, sin vacíos, recorta textos y como mucho doce parejas', () => {
  const n = L.normalizar({ titulo: '  ', parejas: ['🎄', ['API', 'Puerta entre programas'], ['', 'Solo B'], ['', ''], 'x'.repeat(99), ...Array(20).fill('🎁')] });
  assert.equal(n.titulo, 'Tu juego de parejas');
  assert.deepEqual(n.parejas[0], ['🎄', '🎄']);
  assert.deepEqual(n.parejas[1], ['API', 'Puerta entre programas']);
  assert.deepEqual(n.parejas[2], ['Solo B', 'Solo B']);
  assert.equal(n.parejas[3][0].length, L.LARGO);
  assert.equal(n.parejas.length, L.MAX);
  assert.deepEqual(L.normalizar(null).parejas, []);
});

test('repartir: dos cartas por pareja, con su texto', () => {
  const c = L.repartir([['A', 'a'], ['B', 'b'], ['C', 'C']]);
  assert.equal(c.length, 6);
  for (const i of [0, 1, 2]) assert.equal(c.filter((x) => x.pareja === i).length, 2);
  assert.deepEqual(c.filter((x) => x.pareja === 0).map((x) => x.texto).sort(), ['A', 'a']);
});

test('una partida entera: fallo, pareja, cartas que no responden y fin', () => {
  const cartas = [{ pareja: 0 }, { pareja: 1 }, { pareja: 0 }, { pareja: 1 }];
  let e = L.nuevo(cartas), r;
  r = L.pulsar(e, 0); assert.equal(r.que, 'gira'); e = r.e;
  assert.equal(L.pulsar(e, 0).que, 'nada', 'la misma carta otra vez');
  r = L.pulsar(e, 1); assert.equal(r.que, 'fallo'); e = r.e;
  assert.equal(L.pulsar(e, 2).que, 'nada', 'con dos boca arriba, espera');
  e = L.tapar(e);
  r = L.pulsar(e, 0); e = r.e; r = L.pulsar(e, 2); assert.equal(r.que, 'pareja'); e = r.e;
  assert.equal(L.pulsar(e, 2).que, 'nada', 'una carta ya hecha');
  r = L.pulsar(e, 1); e = r.e; r = L.pulsar(e, 3); assert.equal(r.que, 'fin'); e = r.e;
  assert.equal(e.movimientos, 3);
  assert.equal(L.pulsar(e, 99).que, 'nada');
});

test('tablero, reloj y emoji', () => {
  assert.equal(L.columnas(12, 400), 4, 'móvil');
  assert.equal(L.columnas(8, 1000), 4, 'pocas cartas');
  assert.equal(L.columnas(12, 1000), 6, 'escritorio');
  assert.equal(L.reloj(65), '1:05');
  assert.ok(L.esEmoji('🎄'));
  assert.ok(!L.esEmoji('Árbol'));
});
