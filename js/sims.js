'use strict';
/* ===== Etkileşimli simülasyonlar ===== */
const SIMS = {};

function ctrls(el, defs, render) {
  el.innerHTML = `<div class="ctrl">${defs.map(d => `<label>${d.l}: <b data-o="${d.id}"></b> ${d.u || ''}<input type="range" data-i="${d.id}" min="${d.min}" max="${d.max}" step="${d.step || 1}" value="${d.v}"></label>`).join('')}</div><div class="out"></div>`;
  const out = $('.out', el);
  const upd = () => {
    const v = {};
    $$('input[data-i]', el).forEach(i => { v[i.dataset.i] = +i.value; $(`[data-o="${i.dataset.i}"]`, el).textContent = sgn(+i.value).toString().replace('.', ','); });
    render(v, out);
  };
  $$('input', el).forEach(i => i.addEventListener('input', upd)); upd(); return upd;
}
const bar = (pct, col, label) => `<div class="bar"><div style="width:${Math.max(2, Math.min(100, pct))}%;background:${col}"></div><span>${label}</span></div>`;
const ball = (h, c) => `<span class="ball ${c}">${h}</span>`;

/* ---- Modül 0 ---- */
SIMS.seyahat = el => ctrls(el, [
  { id: 'km', l: 'Mesafe', min: 100, max: 600, step: 50, v: 400, u: 'km' }, { id: 'cs', l: 'Tüketim (100 km’de)', min: 4, max: 12, v: 7, u: 'L' },
  { id: 'pr', l: 'Yakıt fiyatı', min: 35, max: 55, v: 45, u: 'TL/L' }, { id: 'tl', l: 'Yol/köprü ücreti', min: 0, max: 300, step: 10, v: 100, u: 'TL' }, { id: 'yh', l: 'YHT bileti', min: 100, max: 1500, step: 50, v: 600, u: 'TL' }
], (v, o) => {
  const car = v.km * v.cs / 100 * v.pr + v.tl, mx = Math.max(car, v.yh);
  const diff = car - v.yh;
  o.innerHTML = `<p>🚗 Otomobil = ${v.km}×${v.cs}/100×${v.pr} + ${v.tl} = <b>${dc(car, 0)} TL</b></p>${bar(car / mx * 100, '#f97316', 'Otomobil ' + dc(car, 0) + ' TL')}${bar(v.yh / mx * 100, '#2563eb', 'YHT ' + v.yh + ' TL')}
  <p class="note">${diff > 0 ? `💡 YHT ile <b>${dc(diff, 0)} TL tasarruf</b> edersin.` : diff < 0 ? `💡 Otomobil ile <b>${dc(-diff, 0)} TL tasarruf</b> edersin.` : 'İkisi eşit maliyetli.'} Kıyas yaparken <b>tüm maliyet kalemlerini</b> (yakıt + ücret) eklemelisin. Farkın işareti, hangisinin pahalı olduğunu gösterir: <b>${dc(diff, 0).replace('-', MN)}</b>.</p>`;
});

SIMS.sifirsinif = el => {
  const items = [['0 °C sıcaklık', 'rel'], ['0 MB internet', 'abs'], ['0 kg tartı', 'abs'], ['Milat 0 yılı', 'rel'], ['Deniz seviyesi 0 m', 'rel'], ['0 TL bakiye', 'abs']];
  el.innerHTML = `<p class="hint">Kartı sürükle-bırak (veya karta, sonra kutuya dokun).</p><div class="pool">${shuf(items).map((it, i) => `<div class="chip" draggable="true" data-k="${it[1]}" id="c${i}">${it[0]}</div>`).join('')}</div>
  <div class="zones"><div class="zone" data-z="abs"><h4>Mutlak sıfır<br><small>“hiç yok” — negatifi anlamsız</small></h4><div class="zi"></div></div><div class="zone" data-z="rel"><h4>Bağıl sıfır<br><small>seçilmiş başlangıç — negatifi var</small></h4><div class="zi"></div></div></div>
  <button class="btn" data-c>Kontrol et</button> <button class="btn ghost" data-r>Yeniden başla</button><div class="msg" aria-live="polite"></div>`;
  let sel = null;
  const put = (chip, z) => { $('.zi', z).appendChild(chip); chip.classList.remove('sel'); sel = null; };
  $$('.chip', el).forEach(c => {
    c.addEventListener('dragstart', e => { e.dataTransfer.setData('text', c.id); });
    c.addEventListener('click', () => { $$('.chip', el).forEach(x => x.classList.remove('sel')); c.classList.add('sel'); sel = c; });
  });
  $$('.zone', el).forEach(z => {
    z.addEventListener('dragover', e => e.preventDefault());
    z.addEventListener('drop', e => { e.preventDefault(); const c = $('#' + e.dataTransfer.getData('text'), el); if (c) put(c, z); });
    z.addEventListener('click', () => { if (sel) put(sel, z); });
  });
  $('[data-c]', el).onclick = () => {
    let ok = 0, placed = 0;
    $$('.chip', el).forEach(c => { const z = c.closest('.zone'); c.classList.remove('good', 'bad'); if (z) { placed++; const g = z.dataset.z === c.dataset.k; c.classList.add(g ? 'good' : 'bad'); if (g) ok++; } });
    $('.msg', el).innerHTML = placed < items.length ? 'Önce tüm kartları yerleştir.' : ok === items.length ? '🎉 Doğru! Sıcaklık, yıl ve deniz seviyesinde sıfır <b>seçilmiş referanstır</b>; kütle, veri ve para “yok”u gösterir.' : `${ok}/${items.length} doğru. İpucu: “Bunun eksisi (−) anlamlı mı?” diye sor.`;
  };
  $('[data-r]', el).onclick = () => SIMS.sifirsinif(el);
};

/* ---- Modül 1 ---- */
SIMS.dikey = el => ctrls(el, [{ id: 's', l: 'Deringöz aracı', min: -20, max: -1, v: -8, u: 'm' }, { id: 't', l: 'Araştırma ekibi', min: 1, max: 20, v: 10, u: 'm' }], (v, o) => {
  const Y = x => 150 - x * 6;
  o.innerHTML = `<svg viewBox="0 0 420 300" class="nl"><rect x="0" y="${Y(0)}" width="420" height="${300 - Y(0)}" fill="#bae6fd"/><rect x="0" y="0" width="420" height="${Y(0)}" fill="#f0f9ff"/>
  <line x1="0" y1="${Y(0)}" x2="420" y2="${Y(0)}" stroke="#0369a1" stroke-width="3"/><text x="8" y="${Y(0) - 6}" class="nlp" fill="#0369a1">Deniz seviyesi (0 m)</text>
  <text x="250" y="${Y(v.t) + 5}" font-size="26">🧑‍🔬</text><text x="60" y="${Y(v.t) + 5}" class="nlp" fill="#16a34a">+${v.t} m</text>
  <text x="250" y="${Y(v.s) + 5}" font-size="26">🚤</text><text x="60" y="${Y(v.s) + 5}" class="nlp" fill="#7c3aed">${MN}${-v.s} m</text>
  <line x1="215" y1="${Y(v.t)}" x2="215" y2="${Y(v.s)}" stroke="#e11d48" stroke-width="3" stroke-dasharray="6"/></svg>
  <p>Düşey uzaklık = ${v.t} + ${-v.s} = <b>${v.t - v.s} m</b>. Zıt yönlerde olduğu için uzaklıklar toplanır.</p>`;
});
SIMS.apartman = el => ctrls(el, [{ id: 'k', l: 'Kat numarası', min: -3, max: 5, v: -2 }], (v, o) => {
  const name = k => k < 0 ? `${-k}. otopark/sığınak katı (${MN}${-k})` : k === 0 ? 'Zemin kat (0)' : `${k}. kat (+${k})`;
  let b = '<svg viewBox="0 0 300 250" class="nl">';
  for (let k = 5; k >= -3; k--) { const y = 10 + (5 - k) * 26; b += `<rect x="70" y="${y}" width="150" height="24" fill="${k === v.k ? '#fde047' : k < 0 ? '#cbd5e1' : '#e0f2fe'}" stroke="#334155"/><text x="145" y="${y + 17}" text-anchor="middle" font-size="13" font-weight="${k === v.k ? 800 : 500}">${sgn(k)}</text>`; }
  o.innerHTML = b + `</svg><p>Asansör şu an: <b>${name(v.k)}</b></p><p class="note">0 işaretsizdir: zemin kat ne artı ne eksidir; hem üst hem alt katların başlangıcıdır.</p>`;
});
SIMS.cekirge = el => {
  let pos = -5, s = 0, jumps = [];
  const draw = () => {
    const arr = jumps.map((j, i) => ({ from: j[0], to: j[1], label: (j[1] - j[0] > 0 ? '+' : '') + sgn(j[1] - j[0]), col: i % 2 ? '#7c3aed' : '#e11d48' }));
    $('.nlbox', el).innerHTML = NL({ min: -8, max: 12, div: 1, pts: [{ v: pos, label: '🦗', col: '#16a34a', dy: -22 }, { v: 7, label: '🎯 +7', col: '#f59e0b', dy: 40 }], arrows: arr, y: 70, h: 130 });
    const m = $('.msg', el);
    if (!s) m.textContent = 'Önce sıçrayış büyüklüğünü seç.';
    else if (pos === 7) m.innerHTML = `🎉 ${jumps.length} sıçrayışta +7’ye ulaştın! −5’ten +7’ye uzaklık 12 birim: <b>12 = ${jumps.length} × ${s}</b>.`;
    else if (pos > 7) m.innerHTML = 'Hedefi aştın. 12 birimi eşit parçalara bölen bir sıçrayış seçmelisin (12’nin çarpanları).';
    else m.textContent = `Konum: ${sgn(pos)}. Devam et!`;
  };
  el.innerHTML = `<p>Çekirge −5’ten +7’ye <b>eşit sıçrayışlarla</b> tam ulaşmalı. Sıçrayış büyüklüğü: ${[1, 2, 3, 4, 6, 5].map(x => `<button class="btn sm" data-s="${x}">${x}</button>`).join(' ')}</p><div class="nlbox"></div><button class="btn" data-j>🦗 Zıpla</button> <button class="btn ghost" data-r>Başa dön</button><div class="msg"></div>`;
  $$('[data-s]', el).forEach(b => b.onclick = () => { s = +b.dataset.s; pos = -5; jumps = []; $$('[data-s]', el).forEach(x => x.classList.toggle('on', x === b)); draw(); });
  $('[data-j]', el).onclick = () => { if (!s || pos >= 7) return; jumps.push([pos, pos + s]); pos += s; draw(); };
  $('[data-r]', el).onclick = () => { pos = -5; jumps = []; draw(); };
  draw();
};
SIMS.kume = el => {
  const nums = [-3, 0, 5, -1, 12, 2];
  el.innerHTML = `<svg viewBox="0 0 440 200" class="nl"><ellipse cx="220" cy="100" rx="205" ry="90" fill="#e0e7ff" stroke="#4338ca" stroke-width="2"/><text x="40" y="40" class="nlp" fill="#4338ca">ℤ  (tam sayılar)</text><ellipse cx="290" cy="105" rx="105" ry="55" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/><text x="250" y="70" class="nlp" fill="#15803d">ℕ (doğal sayılar)</text>
  ${nums.map(n => { const nat = n >= 0; const x = nat ? 235 + (n % 3) * 45 + (n === 0 ? -5 : 0) : 50 + (-n) * 45 - (n === -3 ? 40 : 0); const y = nat ? 105 + (n > 4 ? 20 : 0) - (n === 2 ? 15 : 0) : 120 + (n === -1 ? 20 : -10); return `<g class="kn" data-n="${n}"><circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="#334155"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="700">${sgn(n)}</text></g>`; }).join('')}</svg>
  <div class="msg">Bir sayıya dokun.</div>`;
  $$('.kn', el).forEach(g => g.onclick = () => {
    const n = +g.dataset.n; $('.msg', el).innerHTML = `<b>${sgn(n)}</b> ∈ ℤ ${n >= 0 ? 've ∈ ℕ' : 'ama ∉ ℕ (negatif)'}. ${n === 0 ? '0 işaretsizdir: ne pozitif ne negatif; yine de ℕ ve ℤ içindedir.' : n < 0 ? 'Negatif tam sayılar ℕ dışındadır; bu yüzden ℕ ⊂ ℤ ama ℤ ⊄ ℕ.' : 'Pozitif tam sayı = doğal sayı (0 hariç).'}`;
  });
};

/* ---- Modül 2 ---- */
SIMS.ayna = el => ctrls(el, [{ id: 'p', l: 'Pay', min: -12, max: 12, v: 3 }, { id: 'q', l: 'Payda', min: 1, max: 6, v: 4 }], (v, o) => {
  const x = v.p / v.q;
  o.innerHTML = NL({ min: -4, max: 4, div: v.q, lab: true, y: 70, h: 120, pts: [{ v: x, label: '🐌 ' + txt([v.p, v.q]), col: '#2563eb' }, { v: -x, label: '🪞 ' + txt([-v.p, v.q]), col: '#e11d48', dy: 40 }], extra: (sx, y) => `<line x1="${sx(0)}" y1="${y - 55}" x2="${sx(0)}" y2="${y + 35}" stroke="#0ea5e9" stroke-width="5"/><text x="${sx(0) + 8}" y="${y - 40}" font-size="12" fill="#0369a1">ayna (0)</text>` }) + `<p>Salyangoz <b>${F([v.p, v.q])}</b> noktasında; aynadaki yansıması <b>${F([-v.p, v.q])}</b> (zıt sayı). İkisi de 0’a ${F(rabs(R(v.p, v.q)))} birim uzaklıktadır.</p>`;
});
SIMS.bol = el => ctrls(el, [{ id: 'a', l: 'Başlangıç tam sayısı', min: -5, max: 4, v: -2 }, { id: 'b', l: 'Payda (eş parça sayısı)', min: 2, max: 8, v: 4 }], (v, o) => {
  const pts = []; for (let i = 0; i <= v.b; i++) pts.push({ v: v.a + i / v.b, label: i === 0 || i === v.b ? sgn(v.a + (i ? 1 : 0)) : txt(R(v.a * v.b + i, v.b)), col: i === 0 || i === v.b ? '#16a34a' : '#7c3aed', dy: i % 2 ? 34 : -16 });
  o.innerHTML = NL({ min: v.a - 0.3, max: v.a + 1.3, div: v.b, lab: false, pts, y: 60, h: 110, w: 700 }) + `<p>${sgn(v.a)} ile ${sgn(v.a + 1)} arası <b>${v.b} eş parçaya</b> bölündü; her parça 1/${v.b} birimdir. İlk bölme noktası: ${sgn(v.a)} + 1/${v.b} = <b>${F(R(v.a * v.b + 1, v.b))}</b>.</p>`;
});
SIMS.tanimsiz = el => ctrls(el, [{ id: 'a', l: 'Pay', min: 0, max: 8, v: 8 }, { id: 'b', l: 'Payda', min: 0, max: 8, v: 0 }], (v, o) => {
  let m;
  if (v.b === 0) m = `<div class="bad">${fu(v.a, 0).replace('<span class="fr"><span>' + v.a, '<span class="fr"><span>' + v.a)} → <b>TANIMSIZ</b>.<br>“${v.a} ÷ 0 = ?” için, 0 ile çarpınca ${v.a} eden bir sayı yoktur ${v.a === 0 ? '(0 ile çarpınca 0 eden sayılar sonsuz → belirsiz)' : ''}. Payda 0 olamaz!</div>`;
  else m = `<div class="good">${fu(v.a, v.b)} = <b>${F(R(v.a, v.b))}</b> ${v.a === 0 ? '— pay 0 ise sonuç 0’dır (paylaşılacak bir şey yok).' : `— ${v.a} birim ${v.b} eş parçaya ayrıldı.`}</div>`;
  o.innerHTML = `<p>🍕 ${v.a} pizza ${v.b} kişiye paylaştırılıyor:</p>` + m + '<p class="note">Kıyasla: <b>0/8 = 0</b> (tanımlı) ve <b>8/0 = tanımsız</b>. Sayıların yerini değiştirmek işlemin anlamını değiştirir.</p>';
});
SIMS.kahve = el => ctrls(el, [{ id: 'x', l: 'Paketin kütlesi x', min: 180, max: 220, step: 0.5, v: 196.5, u: 'g' }], (v, o) => {
  const e = Math.abs(v.x - 200), ok = e <= 3;
  o.innerHTML = NL({ min: 180, max: 220, div: 0, lab: false, pts: [{ v: 200, label: '200 hedef', col: '#16a34a' }, { v: v.x, label: dc(v.x), col: ok ? '#2563eb' : '#e11d48', dy: 34 }], arrows: [{ from: v.x, to: 200, label: '|x−200|', col: '#f59e0b' }] }) + `<p>☕ Hata = |x − 200| = |${dc(v.x - 200).replace('-', MN)}| = <b>${dc(e)} g</b>. ${ok ? '✅ Tolerans (±3 g) içinde.' : '⚠️ Tolerans dışında, paket reddedilir.'}</p><p class="note">Mutlak değer, sayının hedefe olan <b>uzaklığını</b> verir; eksik ya da fazla olması yönü değil, miktarı önemlidir.</p>`;
});
SIMS.asansor = el => ctrls(el, [{ id: 'a', l: 'Başlangıç katı', min: -3, max: 6, v: -2 }, { id: 'b', l: 'Varış katı', min: -3, max: 6, v: 4 }], (v, o) => {
  let s = '<svg viewBox="0 0 220 250" class="nl">'; for (let k = 6; k >= -3; k--) { const y = 8 + (6 - k) * 23; s += `<rect x="60" y="${y}" width="100" height="21" fill="${k === v.a ? '#fde047' : k === v.b ? '#86efac' : k < 0 ? '#e2e8f0' : '#f0f9ff'}" stroke="#334155"/><text x="110" y="${y + 15}" text-anchor="middle" font-size="12">${sgn(k)}</text>`; }
  o.innerHTML = s + `</svg><p>Uzaklık = |${sgn(v.b)} − (${sgn(v.a)})| = |${sgn(v.b - v.a)}| = <b>${Math.abs(v.b - v.a)} kat</b></p>`;
});

/* ---- Modül 3 ---- */
SIMS.donus = el => {
  el.innerHTML = `<div class="machine"><div class="in"><span class="ball red"><span class="fr"><span><input type="number" id="dp" value="1" min="-99" max="99"></span><span><input type="number" id="dq" value="7" min="1" max="99"></span></span></span><small>Kırmızı top: rasyonel sayı</small></div><div class="gear">⚙️ ➜</div><div class="outb"></div></div>
  <div class="presets">${[[1, 8], [1, 3], [5, 6], [3, 25], [1, 7], [7, 12], [2, 9]].map(p => `<button class="btn sm ghost" data-p="${p}">${p[0]}/${p[1]}</button>`).join(' ')}</div><div class="out"></div>`;
  const run = () => {
    let p = parseInt($('#dp', el).value), q = parseInt($('#dq', el).value);
    const out = $('.out', el), ob = $('.outb', el);
    if (!q) { ob.innerHTML = ''; out.innerHTML = '<div class="bad">Payda 0 olamaz.</div>'; return; }
    if (isNaN(p)) return; const x = R(p, q), e = decExp(x);
    const pf = primeFactors(x[1]), other = pf.filter(f => f !== 2 && f !== 5);
    ob.innerHTML = `<span class="ball blue">${decHTML(x)}</span><small>Mavi top: ${other.length ? 'devirli' : 'sonlu'} ondalık</small>`;
    out.innerHTML = `<table class="tbl"><tr><td>Sadeleşmiş</td><td>${F(x)}</td></tr><tr><td>Paydanın asal çarpanları</td><td>${x[1] === 1 ? '—' : x[1] + ' = ' + pf.join(' × ')}</td></tr><tr><td>Sonuç</td><td><b>${other.length ? 'DEVİRLİ' : 'SONLU'}</b> ondalık: ${decHTML(x)} ${e.rep ? `(devreden ${e.rep.length} basamak: ${e.rep})` : ''}</td></tr></table>
    <p class="note">${other.length ? `Payda ${other.join(', ')} gibi 2 ve 5’ten farklı asal çarpan içeriyor → paydayı 10’un kuvveti yapamayız → devirli.` : 'Payda yalnız 2 ve 5 çarpanlı → 10, 100, 1000… ile genişletilebilir → sonlu.'}</p>`;
  };
  $$('input', el).forEach(i => i.addEventListener('input', run));
  $$('[data-p]', el).forEach(b => b.onclick = () => { const [a, c] = b.dataset.p.split(',').map(Number); $('#dp', el).value = a; $('#dq', el).value = c; run(); });
  run();
};
SIMS.formul = el => {
  el.innerHTML = `<div class="ctrl"><label>Tam kısım <input type="number" id="fi" value="2" min="0" max="99"></label><label>Devretmeyen basamaklar <input type="text" id="fn" value="3" maxlength="3" pattern="[0-9]*"></label><label>Devreden basamaklar <input type="text" id="fr" value="45" maxlength="3"></label></div><div class="out"></div>`;
  const run = () => {
    const ip = $('#fi', el).value.replace(/\D/g, '') || '0', non = $('#fn', el).value.replace(/\D/g, ''), rep = $('#fr', el).value.replace(/\D/g, ''), o = $('.out', el);
    if (!rep) { o.innerHTML = '<p class="note">Devreden basamak gir.</p>'; return; }
    const all = parseInt(ip + non + rep, 10), nn = parseInt(ip + non, 10), pay = all - nn, payda = parseInt('9'.repeat(rep.length) + '0'.repeat(non.length), 10), x = R(pay, payda);
    o.innerHTML = `<p>Sayı: <b>${ip},${non}${ov(rep)}</b></p><div class="steps"><div>① Sayının tamamı (virgülsüz): <b>${ip + non + rep}</b></div><div>② Devretmeyen kısım (virgülsüz): <b>${ip + non}</b></div><div>③ Pay = ${ip + non + rep} − ${ip + non} = <b>${pay}</b></div><div>④ Payda = ${rep.length} tane 9, ${non.length} tane 0 = <b>${payda}</b></div><div>⑤ Sadeleştir: ${fu(pay, payda)} = <b>${F(x)}</b></div><div>✔ Kontrol: ${F(x)} = ${decHTML(x)}</div></div>`;
  };
  $$('input', el).forEach(i => i.addEventListener('input', run)); run();
};
SIMS.ispat = el => {
  const T = {
    1: `<h4>Strateji 1 – Kesirle çarpma</h4><p>1/3 = 0,${ov(3)}</p><p>3 × 1/3 = 1</p><p>3 × 0,${ov(3)} = 0,${ov(9)}</p><p><b>⇒ 0,${ov(9)} = 1</b></p>`,
    2: `<h4>Strateji 2 – Cebirsel yöntem</h4><p>x = 0,${ov(9)}</p><p>10x = 9,${ov(9)}</p><p>10x − x = 9,${ov(9)} − 0,${ov(9)} = 9</p><p>9x = 9 ⇒ <b>x = 1</b></p>`,
    3: `<h4>Strateji 3 – Sayı doğrusu ve fark</h4><div class="s3"></div><input type="range" min="1" max="12" value="3" class="s3r"><p class="note">Kaç tane 9 yazdığını kaydır: 1 ile arasındaki fark hep 10<sup>−n</sup>; n büyüdükçe 0’a yaklaşır. Aralarında başka sayı yoksa <b>0,${ov(9)} = 1</b>.</p>`
  };
  el.innerHTML = `<div class="tabs">${[1, 2, 3].map(i => `<button class="tab${i === 1 ? ' on' : ''}" data-t="${i}">Strateji ${i}</button>`).join('')}</div><div class="tb"></div>`;
  const show = i => {
    $$('.tab', el).forEach(t => t.classList.toggle('on', t.dataset.t == i)); const tb = $('.tb', el); tb.innerHTML = T[i];
    if (i == 3) { const r = $('.s3r', tb), d = $('.s3', tb); const u = () => { const n = +r.value; d.innerHTML = `<p>0,${'9'.repeat(n)} → 1’e uzaklık: 0,${'0'.repeat(n - 1)}1 = 10<sup>−${n}</sup></p>${NL({ min: 0.9, max: 1.02, div: 0, lab: false, pts: [{ v: 1 - Math.pow(10, -n), label: '0,' + '9'.repeat(Math.min(n, 4)) + (n > 4 ? '…' : ''), col: '#e11d48' }, { v: 1, label: '1', col: '#16a34a', dy: 30 }] })}`; }; r.oninput = u; u(); }
  };
  $$('.tab', el).forEach(t => t.onclick = () => show(t.dataset.t)); show(1);
};

/* ---- Modül 4 ---- */
const DATASETS = {
  gezegen: { t: 'Gezegen yüzey sıcaklıkları (°C)', it: [['Venüs', [464, 1]], ['Dünya', [15, 1]], ['Mars', [-65, 1]], ['Jüpiter', [-110, 1]], ['Neptün', [-201, 1]]] },
  okyanus: { t: 'Okyanus derinlikleri (km, deniz seviyesine göre)', it: [['Mariana', [-11, 1]], ['Porto Riko', [-42, 5]], ['Java', [-29, 4]], ['Kuzey Buz', [-26, 5]], ['Akdeniz', [-9, 2]]] },
  basket: { t: 'Serbest atış başarısı (isabet/atış)', it: [['Ali', [7, 10]], ['Bora', [5, 8]], ['Can', [9, 13]], ['Deniz', [3, 4]], ['Efe', [17, 25]]] }
};
SIMS.siralama = el => {
  let key = 'gezegen', seq = [];
  const draw = () => {
    const d = DATASETS[key]; const items = d.it;
    el.innerHTML = `<div class="tabs">${Object.keys(DATASETS).map(k => `<button class="tab${k === key ? ' on' : ''}" data-k="${k}">${k === 'gezegen' ? '🪐 Gezegen' : k === 'okyanus' ? '🌊 Okyanus' : '🏀 Basketbol'}</button>`).join('')}</div><p><b>${d.t}</b><br>Kartlara <b>küçükten büyüğe</b> sırayla dokun.</p>
    <div class="cards">${items.map((it, i) => `<button class="card${seq.includes(i) ? ' used' : ''}" data-i="${i}">${it[0]}<br><b>${key === 'gezegen' ? sgn(it[1][0]) : key === 'okyanus' ? (it[1][1] === 1 ? sgn(it[1][0]) : (i % 2 ? decHTML(it[1]) : F(it[1]))) : (i % 2 ? decHTML(it[1]) : F(it[1]))}</b></button>`).join('')}</div>
    <div class="seq">Sıra: ${seq.map(i => items[i][0]).join(' < ') || '—'}</div><button class="btn" data-c>Kontrol et</button> <button class="btn ghost" data-r>Sıfırla</button><div class="msg"></div>`;
    $$('.tab', el).forEach(t => t.onclick = () => { key = t.dataset.k; seq = []; draw(); });
    $$('.card', el).forEach(c => c.onclick = () => { const i = +c.dataset.i; if (!seq.includes(i)) seq.push(i); draw(); });
    $('[data-r]', el).onclick = () => { seq = []; draw(); };
    $('[data-c]', el).onclick = () => {
      const m = $('.msg', el); if (seq.length < items.length) { m.textContent = 'Önce tüm kartları sırala.'; return; }
      const ok = seq.every((s, j) => j === 0 || !rlt(items[s][1], items[seq[j - 1]][1]));
      m.innerHTML = ok ? '🎉 Doğru sıralama! ' + (key === 'basket' ? 'Kesirleri ondalığa ya da ortak paydaya çevirerek karşılaştırdın.' : 'Negatif sayılarda mutlak değeri büyük olan daha küçüktür.') : '❌ Tekrar dene. İpucu: ' + (key === 'basket' ? 'tüm başarıları ondalığa çevir.' : 'sayı doğrusunda en solda olan en küçüktür; −201 ile −65’i kıyasla.');
    };
  };
  draw();
};
SIMS.karsilastir = el => {
  el.innerHTML = `<div class="ctrl cmp"><span class="ball red"><input type="number" id="ca" value="3" min="-30" max="30"><hr><input type="number" id="cb" value="5" min="1" max="30"></span><span class="vs">?</span><span class="ball blue"><input type="number" id="cc" value="5" min="-30" max="30"><hr><input type="number" id="cd" value="8" min="1" max="30"></span></div><div class="out"></div>`;
  const run = () => {
    const g = id => parseInt($('#' + id, el).value); const a = g('ca'), b = g('cb'), c = g('cc'), d = g('cd'), o = $('.out', el);
    if ([a, b, c, d].some(isNaN) || b < 1 || d < 1) { o.innerHTML = 'Geçerli sayılar gir (payda ≥ 1).'; return; }
    const x = R(a, b), y = R(c, d), cmp = req(x, y) ? '=' : rlt(x, y) ? '<' : '>';
    const L = b * d / gcd(b, d), pl = a * L / b, pr = c * L / d; const nl = a * c ? (Math.abs(a) * Math.abs(c)) / gcd(Math.abs(a), Math.abs(c)) : 0;
    let h = `<h4>${F(x)} ${cmp} ${F(y)}</h4>`;
    if (a > 0 && c > 0) {
      h += `<div class="steps"><div><b>1) Payda eşitleme:</b> ortak payda ${L} → ${pl}/${L} ve ${pr}/${L} → ${pl > pr ? 'ilki' : pl < pr ? 'ikincisi' : 'ikisi eşit'} ${pl === pr ? '' : 'büyük'}.</div>
      <div><b>2) Pay eşitleme:</b> ortak pay ${nl} → ${nl}/${nl / a * b} ve ${nl}/${nl / c * d}: pay aynıysa <i>paydası küçük olan büyüktür</i>.</div>
      <div><b>3) Yarıma / bütüne yakınlık:</b> |${F(x)} − 1/2| = ${F(rabs(rs(x, [1, 2])))}, |${F(y)} − 1/2| = ${F(rabs(rs(y, [1, 2])))}; bütüne uzaklıklar: ${F(rabs(rs(x, [1, 1])))} ve ${F(rabs(rs(y, [1, 1])))}.</div></div>`;
    } else if (a < 0 && c < 0) {
      h += `<div class="steps"><div><b>Ters sıralama (Sarı–Mor karton):</b> Mor karton negatifler, sarı karton onların zıt (pozitif) eşleridir. Pozitiflerde ${F(rabs(x))} ${req(rabs(x), rabs(y)) ? '=' : rlt(rabs(x), rabs(y)) ? '<' : '>'} ${F(rabs(y))}. Kartları çevirince sıra <b>tersine döner</b>: ${F(x)} ${cmp} ${F(y)}.</div></div>`;
    } else h += `<div class="steps"><div>Negatif sayı her zaman pozitif sayıdan <b>küçüktür</b> (sayı doğrusunda solda).</div></div>`;
    o.innerHTML = h + NL({ min: Math.min(rval(x), rval(y), 0) - 0.5, max: Math.max(rval(x), rval(y), 0) + 0.5, div: 0, lab: false, pts: [{ v: rval(x), label: txt(x), col: '#e11d48' }, { v: rval(y), label: txt(y), col: '#2563eb', dy: 32 }, { v: 0, label: '0', col: '#334155', dy: 24 }] });
  };
  $$('input', el).forEach(i => i.addEventListener('input', run)); run();
};
SIMS.yogun = el => {
  let lo = [0, 1], hi = [1, 1], found = [];
  const draw = () => {
    const mid = rm(ra(lo, hi), [1, 2]);
    el.innerHTML = `<p>Seçili aralık: <b>${txt(lo)}</b> ile <b>${txt(hi)}</b> &nbsp;|&nbsp; Yakınlaştırma: <b>${found.length}</b> kez</p>${NL({ min: rval(lo), max: rval(hi), div: 0, lab: false, pts: [{ v: rval(lo), label: txt(lo), col: '#16a34a' }, { v: rval(hi), label: txt(hi), col: '#16a34a' }, { v: rval(mid), label: txt(mid), col: '#e11d48', dy: 34 }] })}
    <p>Tam ortadaki rasyonel sayı = (${txt(lo)} + ${txt(hi)}) ÷ 2 = <b>${txt(mid)}</b></p><button class="btn" data-l>🔍 Sol yarıyı yakınlaştır</button> <button class="btn" data-r>🔍 Sağ yarıyı yakınlaştır</button> <button class="btn ghost" data-x>Başa dön</button>
    <p class="note">${found.length ? 'Bulunan sayılar: ' + found.map(txt).join(' ; ') + '. ' : ''}Bu işlem sonsuza kadar sürer: iki rasyonel sayı arasında <b>sonsuz tane</b> rasyonel sayı vardır (yoğunluk).</p>`;
    $('[data-l]', el).onclick = () => { found.push(mid); hi = mid; draw(); };
    $('[data-r]', el).onclick = () => { found.push(mid); lo = mid; draw(); };
    $('[data-x]', el).onclick = () => { lo = [0, 1]; hi = [1, 1]; found = []; draw(); };
  };
  draw();
};

/* ---- Modül 5 ---- */
SIMS.pul = el => ctrls(el, [{ id: 'a', l: 'Birinci sayı a', min: -8, max: 8, v: 5 }, { id: 'b', l: 'İkinci sayı b', min: -8, max: 8, v: -3 }, { id: 'op', l: 'İşlem (0: a + b, 1: a − b)', min: 0, max: 1, v: 0 }], (v, o) => {
  const b2 = v.op ? -v.b : v.b, res = v.a + b2;
  const chips = (n, c) => Array(Math.abs(n)).fill(`<span class="pul ${n >= 0 ? 'pos' : 'neg'} ${c || ''}">${n >= 0 ? '+' : MN}</span>`).join('');
  const pairs = Math.min(Math.abs(v.a), Math.abs(b2)) * (v.a * b2 < 0 ? 1 : 0);
  o.innerHTML = `<p><b>${sgn(v.a)} ${v.op ? MN : '+'} (${sgn(v.b)})</b> ${v.op ? `= ${sgn(v.a)} + (${sgn(b2)})  <small>(çıkarma = zıttını ekleme)</small>` : ''}</p>
  <div class="pulrow">${chips(v.a)} <span class="plus">+</span> ${chips(b2)}</div><p>${pairs ? `🧩 ${pairs} tane (+) ve (−) pulu <b>sıfır çifti</b> oluşturup birbirini götürür.` : 'Aynı işaretli pullar birleşir.'} Kalan: <b>${sgn(res)}</b></p>
  ${NL({ min: -16, max: 16, div: 1, y: 70, h: 120, arrows: [{ from: 0, to: v.a, label: sgn(v.a), col: '#2563eb' }, { from: v.a, to: res, label: (b2 >= 0 ? '+' : '') + sgn(b2), col: '#e11d48' }].filter(a => a.from !== a.to), pts: [{ v: res, label: sgn(res), col: '#16a34a', dy: 38 }] })}`;
});
SIMS.yemek = el => {
  let bal = 120, h = [];
  const acts = [['Kantin', -35], ['Yemekhane', -48], ['Pahalı alışveriş', -200], ['Yükleme', 100], ['İade', 20]];
  const draw = () => {
    el.innerHTML = `<div class="card-wallet ${bal < 0 ? 'neg' : ''}">💳 Mert’in yemek kartı<br><big>${sgn(bal)} TL</big>${bal < 0 ? '<br><small>Eksi bakiye = borç</small>' : ''}</div><div>${acts.map((a, i) => `<button class="btn sm" data-i="${i}">${a[0]} ${a[1] > 0 ? '+' : MN}${Math.abs(a[1])}</button>`).join(' ')} <button class="btn sm ghost" data-r>Sıfırla (120)</button></div><div class="seq">${h.map(x => `${sgn(x[0])} → ${sgn(x[1])}`).join(' &nbsp;|&nbsp; ') || 'İşlem yok'}</div>`;
    $$('[data-i]', el).forEach(b => b.onclick = () => { const a = acts[+b.dataset.i]; h.push([bal, bal + a[1]]); if (h.length > 5) h.shift(); bal += a[1]; draw(); });
    $('[data-r]', el).onclick = () => { bal = 120; h = []; draw(); };
  };
  draw();
};
SIMS.utc = el => {
  const C = [['İstanbul', 3], ['Londra', 0], ['Tokyo', 9], ['New York', -5], ['Los Angeles', -8], ['Sydney', 10]];
  el.innerHTML = `<div class="ctrl"><label>Şehir 1 <select id="u1">${C.map((c, i) => `<option value="${i}">${c[0]}</option>`).join('')}</select></label><label>Şehir 2 <select id="u2">${C.map((c, i) => `<option value="${i}" ${i === 3 ? 'selected' : ''}>${c[0]}</option>`).join('')}</select></label></div><div class="out"></div>`;
  const run = () => {
    const a = C[+$('#u1', el).value], b = C[+$('#u2', el).value], d = a[1] - b[1];
    $('.out', el).innerHTML = `<p>${a[0]}: UTC${a[1] >= 0 ? '+' : MN}${Math.abs(a[1])} &nbsp; ${b[0]}: UTC${b[1] >= 0 ? '+' : MN}${Math.abs(b[1])}</p><p>Saat farkı = ${sgn(a[1])} − (${sgn(b[1])}) = <b>${sgn(d)}</b> → ${a[0]}, ${b[0]}’dan <b>${Math.abs(d)} saat ${d >= 0 ? 'ileride' : 'geride'}</b>.</p>${NL({ min: -10, max: 12, div: 1, y: 60, h: 105, pts: [{ v: a[1], label: a[0], col: '#2563eb' }, { v: b[1], label: b[0], col: '#e11d48', dy: 36 }], arrows: [{ from: b[1], to: a[1], label: sgn(d), up: 28 }].filter(x => x.from !== x.to) })}`;
  };
  $$('select', el).forEach(s => s.onchange = run); run();
};
SIMS.iklim = el => ctrls(el, [{ id: 'mx', l: 'En sıcak (Antalya, Ocak)', min: 5, max: 25, v: 15, u: '°C' }, { id: 'mn', l: 'En soğuk (Erzurum, Ocak)', min: -25, max: 0, v: -10, u: '°C' }], (v, o) => {
  o.innerHTML = `<p>🌡️ Sıcaklık farkı = ${v.mx} − (${sgn(v.mn)}) = ${v.mx} + ${-v.mn} = <b>${v.mx - v.mn} °C</b></p>${NL({ min: -25, max: 25, div: 5, y: 60, h: 105, pts: [{ v: v.mx, label: v.mx + ' °C', col: '#e11d48' }, { v: v.mn, label: sgn(v.mn) + ' °C', col: '#2563eb' }], arrows: [{ from: v.mn, to: v.mx, label: '+' + (v.mx - v.mn), col: '#f59e0b', up: 30 }] })}`;
});
SIMS.klima = el => ctrls(el, [{ id: 'k', l: 'Tuş değeri k (kırmızı +, mavi −)', min: -4, max: 4, v: 2 }, { id: 'n', l: 'Tuşa basma sayısı n (negatif: geri al)', min: -4, max: 4, v: 3 }], (v, o) => {
  const col = v.k >= 0 ? 'red' : 'blue';
  let rows = ''; for (let n = 4; n >= -4; n--) rows += `<tr class="${n === v.n ? 'hl' : ''}"><td>${sgn(v.k)} × ${n < 0 ? '(' + sgn(n) + ')' : n}</td><td>${sgn(v.k * n)}</td></tr>`;
  const rule = v.k === 0 || v.n === 0 ? 'Biri 0 ise çarpım 0.' : v.k * v.n > 0 ? (v.k > 0 ? '(+)×(+) = (+)' : '(−)×(−) = (+)  → eksi tuşu geri almak, sıcaklığı artırır.') : (v.k > 0 ? '(+)×(−) = (−)' : '(−)×(+) = (−)');
  o.innerHTML = `<div class="remote"><span class="rb ${col}">${v.k >= 0 ? '+' : MN}${Math.abs(v.k)} °C</span> × ${v.n < 0 ? '(' + sgn(v.n) + ')' : v.n} = <b>${sgn(v.k * v.n)}</b> °C</div><p>${v.n >= 0 ? `Tuşa ${v.n} kez basıldı: ${Array(Math.abs(v.n)).fill(sgn(v.k)).join(' + ') || '0'} = ${sgn(v.k * v.n)}` : `Tuşa basılması ${-v.n} kez GERİ ALINDI: ${sgn(v.k * v.n)}`}.</p><p class="rule">📐 İşaret kuralı: <b>${rule}</b></p><table class="tbl pat"><tr><th>İşlem</th><th>Sonuç</th></tr>${rows}</table><p class="note">Örüntü: n 1 azaldıkça sonuç ${sgn(-v.k)} değişir; sıfırı geçince işaret kendiliğinden döner.</p>`;
});
SIMS.sirke = el => ctrls(el, [{ id: 'a', l: 'Sirke miktarı', min: 1, max: 6, v: 3, u: 'L' }, { id: 'p', l: 'Şişe kapasitesi payı', min: 1, max: 5, v: 1 }, { id: 'q', l: 'Şişe kapasitesi paydası', min: 2, max: 8, v: 2 }], (v, o) => {
  const p = Math.min(v.p, v.q - 1 || 1), r = R(v.a * v.q, p), n = v.a * v.q / p;
  let b = '<div class="bottles">'; const full = Math.floor(n), part = n - full;
  for (let i = 0; i < Math.min(full, 40); i++) b += '<span class="bt full">🍾</span>'; if (part > 0.001 && full < 40) b += `<span class="bt part" style="opacity:${0.35 + part * 0.6}">🍾</span>`;
  o.innerHTML = `<p>${v.a} L ÷ ${fu(p, v.q)} L = ?</p>${b}</div><p>“${v.a} L içinde kaç tane ${fu(p, v.q)} L var?” → ${v.a} ÷ ${fu(p, v.q)} = ${v.a} × <b>${fu(v.q, p)}</b> (ikinci kesri ters çevirip çarp) = <b>${F(r)}</b> şişe.</p>`;
});
SIMS.us = el => ctrls(el, [{ id: 'n', l: 'Adım sayısı n', min: 0, max: 8, v: 4 }], (v, o) => {
  const dots = 2 ** v.n; let bt = '<div class="dots">'; for (let i = 0; i < Math.min(dots, 128); i++) bt += '<i></i>'; bt += '</div>';
  let bars = '<svg viewBox="0 0 400 140" class="nl">'; for (let i = 0; i <= v.n; i++) { const h = 110 * Math.pow(.5, i); bars += `<rect x="${12 + i * 42}" y="${125 - h}" width="30" height="${h}" fill="#f59e0b"/><text x="${27 + i * 42}" y="138" text-anchor="middle" font-size="10">${i}</text>`; }
  o.innerHTML = `<h4>🦠 Bakteri bölünmesi: 2<sup>${v.n}</sup> = ${dots}</h4>${bt}<p>2<sup>${v.n}</sup> = ${Array(v.n).fill(2).join(' × ') || '1'} = <b>${dots}</b></p><h4>🏀 Zıplayan top: (1/2)<sup>${v.n}</sup> = ${F(R(1, dots))} m</h4>${bars}</svg><p>(1/2)<sup>${v.n}</sup> = ${fu(1, 2)} × … (${v.n} kez) = <b>${fu(1, dots)}</b>. Pay ve payda ayrı ayrı kuvvetlenir: 1<sup>${v.n}</sup>/2<sup>${v.n}</sup>.</p>`;
});
SIMS.parantez = el => ctrls(el, [{ id: 'b', l: 'Taban', min: 2, max: 6, v: 3 }, { id: 'e', l: 'Üs', min: 2, max: 5, v: 2 }], (v, o) => {
  const pw = v.b ** v.e, A = (-v.b) ** v.e, B = -pw;
  o.innerHTML = `<div class="duel"><div class="good"><h4>(−${v.b})<sup>${v.e}</sup></h4><p>Parantez: eksi de tabana dahil.</p><p>= ${Array(v.e).fill('(' + MN + v.b + ')').join(' × ')}</p><p>= <b>${sgn(A)}</b> <small>(${v.e % 2 ? 'tek kuvvet → negatif' : 'çift kuvvet → pozitif'})</small></p></div>
  <div class="bad"><h4>−${v.b}<sup>${v.e}</sup></h4><p>Üs yalnız ${v.b}’yi kuvvetlendirir.</p><p>= −(${Array(v.e).fill(v.b).join(' × ')})</p><p>= <b>${sgn(B)}</b></p></div></div><p class="note">🔍 Dedektör: ${A === B ? 'Tek kuvvette ikisi aynı sonucu verir.' : 'Parantez farkı sonucu değiştirdi!'} Eksi parantezin içindeyse kuvvete katılır, dışındaysa kuvvetten sonra işleme girer.</p>`;
});
SIMS.coklu = el => {
  const P = [
    { e: `<span class="fr"><span>2<sup>3</sup> − 4 × 3</span><span>5 − 7</span></span>`, s: ['Pay: önce üs → 8 − 4 × 3', 'Sonra çarpma → 8 − 12 = −4', 'Payda: 5 − 7 = −2', 'Böl: (−4) ÷ (−2) = <b>2</b>'] },
    { e: `<span class="fr"><span>${fu(1, 2)} + ${fu(1, 3)}</span><span>1 − ${fu(1, 6)}</span></span>`, s: ['Pay: 3/6 + 2/6 = 5/6', 'Payda: 6/6 − 1/6 = 5/6', 'Böl: 5/6 ÷ 5/6 = 5/6 × 6/5', '= <b>1</b>'] },
    { e: `−2<sup>2</sup> + (−2)<sup>2</sup> × ${fu(1, 2)}`, s: ['Üsler: −2² = −4 ; (−2)² = 4', 'Çarpma: 4 × 1/2 = 2', 'Toplama: −4 + 2 = <b>−2</b>'] },
    { e: `(${MN}${fu(3, 4)} + 1) ÷ ${fu(1, 8)} − 3`, s: ['Parantez: −3/4 + 4/4 = 1/4', 'Bölme: 1/4 ÷ 1/8 = 1/4 × 8 = 2', 'Çıkarma: 2 − 3 = <b>−1</b>'] }
  ]; let pi = 0, st = 0;
  const draw = () => {
    el.innerHTML = `<div class="tabs">${P.map((_, i) => `<button class="tab${i === pi ? ' on' : ''}" data-p="${i}">Örnek ${i + 1}</button>`).join('')}</div><div class="expr">${P[pi].e}</div><div class="steps">${P[pi].s.slice(0, st).map((s, i) => `<div>Adım ${i + 1}: ${s}</div>`).join('')}</div><button class="btn" data-n>${st < P[pi].s.length ? 'Sonraki adım ▶' : '✔ Bitti – baştan'}</button><p class="note">İşlem önceliği: parantez / kesir çizgisi → üs → çarpma-bölme → toplama-çıkarma. Kesir çizgisi parantez gibidir: pay ve paydayı <b>ayrı</b> hesapla.</p>`;
    $$('.tab', el).forEach(t => t.onclick = () => { pi = +t.dataset.p; st = 0; draw(); });
    $('[data-n]', el).onclick = () => { st = st < P[pi].s.length ? st + 1 : 0; draw(); };
  };
  draw();
};

/* ---- Frayer modeli (etkileşimli / statik) ---- */
function frayerHTML(f, interactive) {
  const defHtml = interactive ? `${f.def.pre} <select class="fr-sel"><option value="">▼ seç</option>${f.def.opts.map((o, i) => `<option value="${i}">${o}</option>`).join('')}</select> ${f.def.post}` : `${f.def.pre} <b>${f.def.opts[f.def.ok]}</b> ${f.def.post}`;
  const exList = interactive
    ? f.items.map((it, i) => `<div class="fi" data-ok="${it.ok ? 1 : 0}"><span>${it.h}</span><span class="fb"><button data-v="1">Örnek</button><button data-v="0">Hatalı örnek</button></span></div>`).join('')
    : `<div class="cols"><div><b>Örnek:</b><ul>${f.items.filter(i => i.ok).map(i => `<li>${i.h}</li>`).join('')}</ul></div><div><b>Hatalı örnek:</b><ul>${f.items.filter(i => !i.ok).map(i => `<li>${i.h}</li>`).join('')}</ul></div></div>`;
  return `<div class="frayer"><div class="fq tl"><h5>Tanım</h5><p>${defHtml}</p></div><div class="fq tr"><h5>Özellikler</h5><ul>${f.props.map(p => `<li>${p}</li>`).join('')}</ul></div><div class="fcenter">${f.c}</div><div class="fq bl fex"><h5>${interactive ? 'Örnek / Hatalı örnek – sınıflandır' : 'Örnek ve Hatalı Örnek'}</h5>${exList}</div></div>${interactive ? '<button class="btn" data-fc>Frayer’ı kontrol et</button><div class="msg"></div>' : ''}`;
}
function mountFrayer(el, f) {
  el.innerHTML = frayerHTML(f, true);
  $$('.fi button', el).forEach(b => b.onclick = () => { const row = b.closest('.fi'); row.dataset.sel = b.dataset.v; $$('button', row).forEach(x => x.classList.toggle('on', x === b)); });
  $('[data-fc]', el).onclick = () => {
    let ok = 0; const sel = $('.fr-sel', el); const defOK = sel.value === String(f.def.ok); sel.classList.toggle('good', defOK); sel.classList.toggle('bad', !defOK && sel.value !== '');
    const rows = $$('.fi', el); let ans = 0;
    rows.forEach(r => { r.classList.remove('good', 'bad'); if (r.dataset.sel !== undefined) { ans++; const g = r.dataset.sel === r.dataset.ok; r.classList.add(g ? 'good' : 'bad'); if (g) ok++; } });
    const m = $('.msg', el);
    m.innerHTML = (!defOK ? '✏️ Tanımı tamamlayan ifadeyi yeniden seç. ' : '✅ Tanım doğru. ') + (ans < rows.length ? 'Tüm örnekleri sınıflandır.' : ok === rows.length ? '🎉 Tüm örnekler doğru!' : `${ok}/${rows.length} doğru; kırmızıları “Özellikler” kutusuna bakarak düzelt.`);
  };
}
