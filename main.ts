// Two-phase solver entry: min2phase (MIT, Chen Shuang) with validated short-solution passes.
// Deterministic: every budget is a probe count, never the clock.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { Cube, parseMoves } from './cube.mjs';

const require = createRequire(import.meta.url);
const m2p = require('./min2phase.js');

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const len = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);

function valid(facelets, s) {
  const names = s.trim().split(/\s+/).filter(Boolean);
  if (!names.length) return false;
  try {
    return Cube.fromFacelets(facelets).apply(parseMoves(names.join(' '))).isSolved();
  } catch {
    return false;
  }
}

function solveOne(facelets) {
  // Pass 1: first solutions inside 19 moves.
  let best = new m2p.Search().solution(facelets, 19, 1e5, 0) || '';
  if (!valid(facelets, best)) best = '';
  // Pass 2: keep probing for a shorter one when pass 1 was long; a candidate
  // replaces the best only after it validates on the cube.
  if (!best || len(best) >= 19) {
    const more = new m2p.Search().solution(facelets, 19, 5e3, 5e3) || '';
    if (valid(facelets, more) && (!best || len(more) < len(best))) best = more;
  }
  // Last resort: the unconstrained search.
  if (!best) {
    const fallback = new m2p.Search().solution(facelets) || '';
    best = valid(facelets, fallback) ? fallback : '';
  }
  return best.trim().split(/\s+/).filter(Boolean).join(' ');
}

for (const id of readdirSync(I).sort()) {
  const facelets = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const answer = solveOne(facelets);
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), answer + '\n');
}
