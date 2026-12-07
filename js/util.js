'use strict';
/* ===== Yardımcı fonksiyonlar: rasyonel aritmetik, ayrıştırıcı, sayı doğrusu, matematik klavyesi ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[rnd(0, a.length - 1)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const MN = '−';

/* Rasyonel sayı = [pay, payda] (sadeleşmiş, payda > 0) */
const R = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
const ra = (x, y) => R(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
const rs = (x, y) => ra(x, [-y[0], y[1]]);
const rm = (x, y) => R(x[0] * y[0], x[1] * y[1]);
const rd = (x, y) => R(x[0] * y[1], x[1] * y[0]);
const rp = (x, n) => { let r = [1, 1]; for (let i = 0; i < Math.abs(n); i++) r = rm(r, x); return n < 0 ? R(r[1], r[0]) : r; };
const req = (x, y) => x[0] === y[0] && x[1] === y[1];
const rlt = (x, y) => x[0] * y[1] < y[0] * x[1];
const rabs = x => [Math.abs(x[0]), x[1]];
const rneg = x => [-x[0], x[1]];
const rval = x => x[0] / x[1];

/* Görüntüleme (HTML) */
const sgn = n => n < 0 ? MN + (-n) : '' + n;
const fu = (n, d) => (d === 1 ? sgn(n) : `${n < 0 ? MN : ''}<span class="fr"><span>${Math.abs(n)}</span><span>${d}</span></span>`);
const F = x => { x = R(x[0], x[1]); return fu(x[0], x[1]); };
const ov = s => `<span class="ov">${s}</span>`;
const txt = x => { x = R(x[0], x[1]); return x[1] === 1 ? sgn(x[0]) : `${sgn(x[0])}/${x[1]}`; };
const dc = (v, k = 1) => (+v).toFixed(k).replace('.', ',');

/* Ondalık açılım: {neg, ip, non, rep} */
function decExp(x) {
  const neg = x[0] < 0; const n = Math.abs(x[0]), d = x[1];
  const ip = Math.floor(n / d); let r = n % d; const seen = {}; const digs = []; let start = -1;
  while (r !== 0) {
    if (seen[r] !== undefined) { start = seen[r]; break; }
    seen[r] = digs.length; r *= 10; digs.push(Math.floor(r / d)); r %= d;
  }
  const non = start < 0 ? digs : digs.slice(0, start);
  const rep = start < 0 ? [] : digs.slice(start);
  return { neg, ip, non: non.join(''), rep: rep.join('') };
}
function decHTML(x) { const e = decExp(x); return (e.neg ? MN : '') + e.ip + ((e.non || e.rep) ? ',' : '') + e.non + (e.rep ? ov(e.rep) : ''); }
const isFinite10 = x => { let d = x[1]; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; };
function primeFactors(n) { const f = []; let d = 2; while (n > 1) { while (n % d === 0) { f.push(d); n /= d; } d++; } return f; }

/* ===== Ayrıştırıcı: öğrenci girişini rasyonel sayıya çevirir ===== */
function numTok(t) {
  const [ip, dp] = t.split(','); let val = [parseInt(ip, 10), 1];
  if (dp !== undefined) {
    let non = '', rep = '';
    for (const c of dp.match(/\d\u0305?/g)) {
      if (c.length > 1) rep += c[0]; else { if (rep) throw 0; non += c; }
    }
    const m = non.length, r = rep.length;
    if (m) val = ra(val, R(parseInt(non, 10), 10 ** m));
    if (r) val = ra(val, R(parseInt(rep, 10), (10 ** r - 1) * 10 ** m));
  }
  return val;
}
function evalExpr(str) {
  let s = str.replace(/[−–]/g, '-').replace(/[×·*]/g, '*').replace(/÷/g, '/');
  s = s.replace(/(-?)(\d+)\s+(\d+)\/(\d+)/g, (m, sg, a, b, c) => `${sg}(${a}+${b}/${c})`);
  s = s.replace(/\s+/g, '');
  if (!s) throw 0;
  const toks = s.match(/\d+(?:,[\d\u0305]+)?|[-+*\/^()]/g) || [];
  if (toks.join('') !== s) throw 0;
  let i = 0;
  const atom = () => {
    const t = toks[i++];
    if (t === '(') { const v = expr(); if (toks[i++] !== ')') throw 0; return v; }
    if (t && /^\d/.test(t)) return numTok(t);
    throw 0;
  };
  const pw = () => {
    const b = atom();
    if (toks[i] === '^') {
      i++; let neg = false; if (toks[i] === '-') { neg = true; i++; }
      const e = atom(); if (e[1] !== 1) throw 0;
      const n = neg ? -e[0] : e[0]; if (b[0] === 0 && n < 0) throw 0;
      return rp(b, n);
    }
    return b;
  };
  const un = () => { if (toks[i] === '-') { i++; const v = un(); return [-v[0], v[1]]; } if (toks[i] === '+') { i++; return un(); } return pw(); };
  const term = () => {
    let v = un();
    while (toks[i] === '*' || toks[i] === '/') {
      const o = toks[i++]; const t = un();
      if (o === '/') { if (t[0] === 0) throw 0; v = rd(v, t); } else v = rm(v, t);
    }
    return v;
  };
  const expr = () => {
    let v = term();
    while (toks[i] === '+' || toks[i] === '-') { const o = toks[i++]; const t = term(); v = o === '+' ? ra(v, t) : rs(v, t); }
    return v;
  };
  const v = expr(); if (i !== toks.length) throw 0; return v;
}
const parseVal = s => { try { return evalExpr(s); } catch (e) { return null; } };

/* ===== Güzel yazım önizlemesi ===== */
function pretty(s) {
  let h = s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  h = h.replace(/(\d[\d,\u0305]*)\/(\d[\d,\u0305]*)/g, '<span class="fr"><span>$1</span><span>$2</span></span>');
  h = h.replace(/\^(-?\d+|\([^)]*\))/g, '<sup>$1</sup>');
  h = h.replace(/-/g, MN).replace(/\*/g, '×');
  return h.replace(/(\d)\u0305/g, '<span class="ov">$1</span>');
}

/* ===== Sayı doğrusu (SVG) ===== */
function NL(o) {
  const { min, max, div = 1, pts = [], arrows = [], w = 680, h = 110, extra, lab = true, y = 62 } = o;
  const pad = 34, sx = v => pad + (v - min) / (max - min) * (w - 2 * pad);
  let s = `<svg viewBox="0 0 ${w} ${h}" class="nl" role="img" aria-label="Sayı doğrusu"><defs><marker id="ah" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e11d48"/></marker></defs>`;
  s += `<line x1="${pad - 16}" y1="${y}" x2="${w - pad + 16}" y2="${y}" stroke="#334155" stroke-width="3"/><polygon points="${w - pad + 20},${y} ${w - pad + 10},${y - 5} ${w - pad + 10},${y + 5}" fill="#334155"/><polygon points="${pad - 20},${y} ${pad - 10},${y - 5} ${pad - 10},${y + 5}" fill="#334155"/>`;
  const lo = Math.ceil(min * Math.max(div, 1) - 1e-9), hi = Math.floor(max * Math.max(div, 1) + 1e-9);
  if (div > 0) for (let i = lo; i <= hi; i++) {
    const v = i / div, major = i % div === 0;
    s += `<line x1="${sx(v)}" y1="${y - (major ? 9 : 5)}" x2="${sx(v)}" y2="${y + (major ? 9 : 5)}" stroke="#334155" stroke-width="${major ? 2 : 1.2}"/>`;
    if (major && lab) s += `<text x="${sx(v)}" y="${y + 26}" text-anchor="middle" class="nlt">${sgn(v)}</text>`;
  }
  arrows.forEach(a => {
    const x1 = sx(a.from), x2 = sx(a.to), mid = (x1 + x2) / 2, up = a.up || 38;
    s += `<path d="M${x1},${y - 6} Q${mid},${y - up - 14} ${x2},${y - 6}" fill="none" stroke="${a.col || '#e11d48'}" stroke-width="3" marker-end="url(#ah)"/>`;
    if (a.label) s += `<text x="${mid}" y="${y - up / 2 - 12}" text-anchor="middle" class="nlt" fill="${a.col || '#e11d48'}">${a.label}</text>`;
  });
  if (extra) s += extra(sx, y);
  pts.forEach(p => {
    s += `<circle cx="${sx(p.v)}" cy="${y}" r="7" fill="${p.col || '#2563eb'}" stroke="#fff" stroke-width="2"/>`;
    if (p.label) s += `<text x="${sx(p.v)}" y="${y + (p.dy ?? -16)}" text-anchor="middle" class="nlp" fill="${p.col || '#2563eb'}">${p.label}</text>`;
  });
  return s + '</svg>';
}

/* ===== Matematik klavyesi ===== */
function mathInput(container, opt = {}) {
  container.classList.add('mi');
  container.innerHTML = `<div class="mi-prev" aria-live="polite"><span class="ph">Cevabını yaz…</span></div>
  <input class="mi-in" type="text" inputmode="none" autocomplete="off" spellcheck="false" aria-label="Cevap">
  <div class="mi-keys"></div>`;
  const inp = $('.mi-in', container), prev = $('.mi-prev', container), keys = $('.mi-keys', container);
  const upd = () => { prev.innerHTML = inp.value ? pretty(inp.value) : '<span class="ph">Cevabını yaz…</span>'; };
  const ins = t => { const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? s; inp.setRangeText(t, s, e, 'end'); inp.focus(); upd(); };
  const ovl = () => {
    const p = inp.selectionStart ?? inp.value.length; const v = inp.value;
    if (p > 0 && /\d/.test(v[p - 1]) && v[p] !== '\u0305') { inp.setRangeText('\u0305', p, p, 'end'); } upd(); inp.focus();
  };
  const defs = [
    ['7', '7'], ['8', '8'], ['9', '9'], ['÷', '÷', 'op'], ['⌫', 'bs', 'fn'],
    ['4', '4'], ['5', '5'], ['6', '6'], ['×', '*', 'op'], ['C', 'clr', 'fn'],
    ['1', '1'], ['2', '2'], ['3', '3'], ['−', '-', 'op'], ['(', '(', 'op'],
    ['0', '0'], [',', ',', 'op'], ['+', '+', 'op'], ['□⁄□', '/', 'sp', 'Kesir çizgisi'], [')', ')', 'op'],
    ['□ □⁄□', ' ', 'sp', 'Tam sayılı kesir: tam kısım, boşluk, pay/payda'], ['x̄', 'ov', 'sp', 'Devir çizgisi: imlecin solundaki rakamı devreden yapar'], ['xʸ', '^', 'sp', 'Üs']
  ];
  defs.forEach(([l, a, c, t]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'key ' + (c || ''); b.innerHTML = l; if (t) b.title = t;
    b.addEventListener('click', () => {
      if (a === 'bs') { const s = inp.selectionStart; if (s > 0) { inp.setRangeText('', s - 1, s, 'end'); } upd(); inp.focus(); }
      else if (a === 'clr') { inp.value = ''; upd(); inp.focus(); }
      else if (a === 'ov') ovl(); else ins(a);
    });
    keys.appendChild(b);
  });
  inp.addEventListener('input', upd);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && opt.onEnter) opt.onEnter(); });
  return { get value() { return inp.value; }, set value(v) { inp.value = v; upd(); }, focus: () => inp.focus(), el: inp };
}
