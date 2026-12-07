'use strict';
/* ===== Uygulama motoru: yönlendirme, Mastery Gate, telafi, karne ===== */
const KEY = 'm7_rasyonel_v1', PASS = 85, FPASS = 90;
const OKEYS = ['K0', 'K1', 'K2', 'K3', 'K4', 'K5', 'K6'];
let S = load();
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.unlocked) return s; } catch (e) { } return { unlocked: [0], best: {}, att: {}, out: {}, exit: null, name: '' }; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
const main = $('#main'), nav = $('#nav');
const modName = id => id === 'final' ? 'Tema Sonu Genel Sınavı' : `Modül ${id}: ${MODS[id].title}`;
const isOpen = id => S.unlocked.includes(id);
const nextOf = id => id === 5 ? 'final' : id + 1;
const outPct = k => { const o = S.out[k]; if (!o) return null; const x = o.fin || o.mod; return x ? Math.round(100 * x.c / x.t) : null; };
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 3200); }

/* ---------- Gezinme paneli ---------- */
function renderNav() {
  const done = Object.keys(S.best).filter(k => S.best[k] >= (k === 'final' ? FPASS : PASS)).length;
  nav.innerHTML = `<div class="prog"><div class="ring" style="--p:${Math.round(done / 7 * 100)}"><span>${done}/7</span></div><div><b>Tam Öğrenme</b><br><small>Kilit eşiği %${PASS}</small></div></div>
  <a href="#/" class="nl-i">🏠 Ana sayfa</a>
  ${[...MODS.map(m => m.id), 'final'].map(id => {
    const open = isOpen(id), b = S.best[id]; const pass = b !== undefined && b >= (id === 'final' ? FPASS : PASS);
    const t = id === 'final' ? '🏆 Tema Sonu Sınavı' : `${MODS[id].icon} Modül ${id}`;
    return `<a href="${open ? (id === 'final' ? '#/final' : '#/mod/' + id) : '#/locked'}" class="nl-i ${open ? '' : 'lock'} ${pass ? 'pass' : ''}" ${open ? '' : 'aria-disabled="true"'}>${open ? (pass ? '✅' : '🔓') : '🔒'} ${t}${b !== undefined ? `<small>${b}%</small>` : ''}</a>`;
  }).join('')}
  <a href="#/karne" class="nl-i">📋 Kazanım Karnesi</a>`;
}

/* ---------- Yönlendirme ---------- */
function route() {
  const h = location.hash.replace(/^#\/?/, '').split('/');
  window.scrollTo(0, 0);
  if (h[0] === 'mod' && MODS[+h[1]]) { if (!isOpen(+h[1])) { toast('🔒 Bu modül kilitli. Önceki modülü ≥%85 ile bitir.'); location.hash = '#/'; return; } renderLesson(+h[1]); }
  else if (h[0] === 'quiz' && MODS[+h[1]]) { if (!isOpen(+h[1])) { location.hash = '#/'; return; } startQuiz(+h[1]); }
  else if (h[0] === 'final') { if (!isOpen('final')) { toast('🔒 Genel sınav için Modül 5’i ≥%85 ile bitir.'); location.hash = '#/'; return; } startQuiz('final'); }
  else if (h[0] === 'karne') renderKarne();
  else if (h[0] === 'locked') { toast('🔒 Önce önceki modülün mini testinden en az %85 almalısın.'); history.back(); }
  else renderHome();
  renderNav();
}
window.addEventListener('hashchange', route);

/* ---------- Ana sayfa ---------- */
function renderHome() {
  main.innerHTML = `<section class="hero"><h1>Rasyonel Sayılar Macerası 🚀</h1><p>7. Sınıf Matematik · Türkiye Yüzyılı Maarif Modeli · Tema 1: Sayılar ve Nicelikler (1)<br>Rasyonel Sayılar ve Rasyonel Sayılarla İşlemler</p>
  <div class="pills"><span>Bloom Tam Öğrenme</span><span>Somut → Görsel → Soyut</span><span>Mastery Gate %85</span><span>Hedef: kazanımlarda ≥%90</span></div></section>
  <section class="how card"><h2>Nasıl ilerliyorum?</h2><ol><li><b>Keşfet:</b> etkileşimli araçlarla dene.</li><li><b>Pekiştir:</b> Frayer kartlarını tamamla.</li><li><b>Kanıtla:</b> mini testten ≥%85 al; kilit açılır.</li><li><b>%85 altı mı?</b> Telafi ve Kavram İyileştirme Kartı + paralel yeni sorular seni bekler.</li></ol></section>
  <h2 class="sec-t">Öğrenme Yolu</h2><div class="path">${[...MODS.map(m => m.id), 'final'].map(id => {
    const open = isOpen(id), b = S.best[id]; const m = id === 'final' ? { icon: '🏆', title: 'Tema Sonu Genel Değerlendirme', intro: '16 soruluk sınav: ders kitabındaki problemler + Frayer kavram soruları. Hedef ≥%90.' } : MODS[id];
    return `<a class="mcard ${open ? '' : 'lock'}" href="${open ? (id === 'final' ? '#/final' : '#/mod/' + id) : '#/locked'}"><div class="mi-ic">${m.icon}</div><div><h3>${id === 'final' ? m.title : 'Modül ' + id + ': ' + m.title}</h3><p>${m.intro}</p></div><div class="mst">${open ? (b !== undefined ? `<b class="${b >= (id === 'final' ? FPASS : PASS) ? 'ok' : 'no'}">%${b}</b>` : 'Başla ▶') : '🔒'}</div></a>`;
  }).join('')}</div>`;
}

/* ---------- Ders ---------- */
function renderLesson(id) {
  const m = MODS[id];
  main.innerHTML = `<div class="crumbs"><a href="#/">Ana sayfa</a> › Modül ${id}</div><h1>${m.icon} Modül ${id}: ${m.title}</h1><p class="lead">${m.intro}</p><div class="tags">${m.k.map(k => `<span class="tag" title="${KAZANIM[k]}">${k}</span>`).join('')}</div>
  ${m.sections.map(s => `<section class="card lesson"><span class="cpa ${s.cpa}">${s.cpa}</span><h2>${s.h}</h2>${s.html}</section>`).join('')}
  <section class="card gate"><h2>🔑 Mastery Gate</h2><p>Mini testte en az <b>%${PASS}</b> alırsan bir sonraki ${id === 5 ? 'aşama olan Tema Sonu Sınavı' : 'modül'} açılır. Şu anki en iyi puanın: <b>${S.best[id] !== undefined ? '%' + S.best[id] : '—'}</b></p><a class="btn big" href="#/quiz/${id}">📝 Mini testi başla</a></section>`;
  $$('[data-sim]', main).forEach(e => SIMS[e.dataset.sim](e));
  $$('[data-frayer]', main).forEach(e => mountFrayer(e, MODS[+e.dataset.frayer].frayer));
}

/* ---------- Test ---------- */
let Q = null;
function startQuiz(mod) {
  Q = { mod, qs: buildQuiz(mod), i: 0, res: [] };
  S.att[mod] = (S.att[mod] || 0) + 1; save(); renderQ();
}
function renderQ() {
  const q = Q.qs[Q.i], n = Q.qs.length, isF = Q.mod === 'final';
  main.innerHTML = `<div class="crumbs"><a href="#/">Ana sayfa</a> › ${modName(Q.mod)} › Test (deneme ${S.att[Q.mod]})</div>
  <div class="qprog"><div style="width:${Q.i / n * 100}%"></div></div>
  <section class="card qcard"><div class="qmeta">Soru ${Q.i + 1} / ${n} · <span class="tag" title="${KAZANIM[q.k]}">${q.k}</span></div><div class="qtext">${q.q}</div>${q.fig ? `<div class="fig">${q.fig}</div>` : ''}<div class="qbody"></div><div class="fb" aria-live="polite"></div></section>`;
  const body = $('.qbody', main);
  if (q.t === 'mc') {
    body.innerHTML = q.ch.map((c, i) => `<button class="choice" data-i="${i}">${String.fromCharCode(65 + i)}) ${c.h}</button>`).join('');
    $$('.choice', body).forEach(b => b.onclick = () => {
      const c = q.ch[+b.dataset.i]; $$('.choice', body).forEach(x => x.disabled = true);
      b.classList.add(c.ok ? 'good' : 'bad'); if (!c.ok) $$('.choice', body)[q.ch.findIndex(x => x.ok)].classList.add('good');
      done(!!c.ok, c.ok ? '' : c.msg || 'Bu seçenek doğru değil.');
    });
  } else {
    body.innerHTML = '<div class="mikb"></div><button class="btn big" data-ok>Cevabı kontrol et</button><div class="warn"></div>';
    const mi = mathInput($('.mikb', body), { onEnter: () => $('[data-ok]', body).click() });
    $('[data-ok]', body).onclick = () => {
      const w = $('.warn', body), s = mi.value.trim(); w.textContent = '';
      const v = parseVal(s);
      if (!v) { w.textContent = '⚠️ Cevabını anlayamadım. Sayı, kesir (□⁄□), ondalık (,) veya üslü (xʸ) biçiminde yaz.'; return; }
      if (q.need === 'dec' && /\//.test(s)) { w.textContent = '⚠️ Bu soruda cevabı ondalık gösterimle (virgüllü) yaz.'; return; }
      if (q.need === 'frac' && /,/.test(s) && q.ans[1] !== 1) { w.textContent = '⚠️ Bu soruda cevabı a/b kesri olarak yaz (kesir tuşu □⁄□).'; return; }
      $('[data-ok]', body).disabled = true; mi.el.disabled = true;
      const ok = req(v, q.ans); let msg = '';
      if (!ok) { const hit = q.wr.find(x => req(x.v, v)); msg = hit ? hit.msg : (v[0] * q.ans[0] < 0 ? 'İşaretini kontrol et: sonucun işareti farklı olmalı.' : `Cevabın ${txt(v)}; doğru sonuçla uyuşmuyor. Adımları izle.`); }
      done(ok, msg, ok ? '' : `Doğru cevap: <b>${F(q.ans)}</b>`);
    };
  }
  function done(ok, msg, extra = '') {
    Q.res.push({ k: q.k, ok, msg });
    const fb = $('.fb', main); const last = Q.i === n - 1;
    fb.className = 'fb show ' + (ok ? 'good' : 'bad');
    fb.innerHTML = ok ? `<h4>✅ Harika!</h4><p>${q.steps || ''}</p>` : `<h4>🔎 Kavram yanılgısı analizi</h4><p class="diag">${msg}</p>${extra ? `<p>${extra}</p>` : ''}<details open><summary>Adım adım çözüm ipucu</summary><p>${q.steps || ''}</p></details>`;
    fb.innerHTML += `<button class="btn big" data-n>${last ? 'Sonucu gör' : 'Sonraki soru ▶'}</button>`;
    $('[data-n]', fb).onclick = () => { if (last) finish(); else { Q.i++; renderQ(); } };
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

/* ---------- Sonuç, kilit, telafi ---------- */
function finish() {
  const n = Q.res.length, c = Q.res.filter(r => r.ok).length, pct = Math.round(100 * c / n), isF = Q.mod === 'final', need = isF ? FPASS : PASS;
  const per = {}; Q.res.forEach(r => { per[r.k] = per[r.k] || { c: 0, t: 0 }; per[r.k].t++; if (r.ok) per[r.k].c++; });
  Object.keys(per).forEach(k => { S.out[k] = S.out[k] || {}; S.out[k][isF ? 'fin' : 'mod'] = per[k]; });
  S.best[Q.mod] = Math.max(S.best[Q.mod] || 0, pct);
  const pass = pct >= need; let unlocked = false;
  if (pass && !isF && !isOpen(nextOf(Q.mod))) { S.unlocked.push(nextOf(Q.mod)); unlocked = true; }
  save(); renderNav();
  const bars = Object.keys(per).map(k => `<div class="orow"><span>${k}</span>${okbar(Math.round(100 * per[k].c / per[k].t))}</div>`).join('');
  const diag = [...new Set(Q.res.filter(r => !r.ok && r.msg).map(r => r.msg))];
  let h = `<div class="crumbs"><a href="#/">Ana sayfa</a> › Sonuç</div><section class="card result ${pass ? 'pass' : 'fail'}"><div class="big-pct">%${pct}</div><h2>${pass ? (isF ? '🏆 Tema hedefine ulaştın!' : '🎉 Kilit açıldı!') : '🔁 Henüz tam öğrenme eşiğinde değilsin'}</h2><p>${c} / ${n} doğru · Eşik: %${need}</p><div class="bars">${bars}</div>`;
  if (pass) {
    h += isF ? `<p>Kazanım karneni incele ve <b>3-2-1 Çıkış Kartı</b>nı doldur.</p><a class="btn big" href="#/karne">📋 Karne ve Çıkış Kartı</a>` : `<p>${unlocked ? `<b>${nextOf(Q.mod) === 'final' ? 'Tema Sonu Genel Sınavı' : 'Modül ' + nextOf(Q.mod)}</b> açıldı.` : 'Bu modülü zaten tamamlamıştın.'}</p><a class="btn big" href="#/${nextOf(Q.mod) === 'final' ? 'final' : 'mod/' + nextOf(Q.mod)}">Devam et ▶</a> <a class="btn ghost" href="#/karne">Karne</a>`;
  } else if (isF) {
    const weak = OKEYS.filter(k => per[k] && per[k].c / per[k].t < 0.9);
    h += `<p>Çalışılacak kazanımlar: <b>${weak.join(', ') || '—'}</b>. İlgili modüllerin telafi kartlarına bak ve sınavı yeniden dene.</p><div class="weak">${weak.map(k => `<div class="diagbox"><b>${k}</b> – ${KAZANIM[k]}</div>`).join('')}</div>`;
    h += `<div class="telafi-links">${MODS.map(m => `<a class="btn ghost" href="#/mod/${m.id}">${m.icon} Modül ${m.id}</a>`).join(' ')}</div><a class="btn big" href="#/final" onclick="setTimeout(route,0)">🔁 Sınavı yeniden dene</a>`;
  } else {
    const m = MODS[Q.mod];
    h += `</section><section class="card telafi"><h2>🩹 Telafi ve Kavram İyileştirme Kartı</h2>${diag.length ? `<div class="diagbox"><b>Teşhis edilen hatalar:</b><ul>${diag.map(d => `<li>${d}</li>`).join('')}</ul></div>` : ''}<h3>Frayer Modeli: ${m.frayer.c}</h3>${frayerHTML(m.frayer, false)}<h3>Adım adım çözümlü örnek</h3><div class="worked">${m.remedy.map(s => `<p>${s}</p>`).join('')}</div><p>Şimdi <b>paralel (yeni sayılarla)</b> sorular seni bekliyor.</p><a class="btn big" href="#/quiz/${Q.mod}" id="retry">🔁 Paralel soruları çöz</a> <a class="btn ghost" href="#/mod/${Q.mod}">📖 Konuyu tekrar çalış</a>`;
  }
  main.innerHTML = h + '</section>';
  const rt = $('#retry'); if (rt) rt.onclick = e => { e.preventDefault(); startQuiz(Q.mod); };
  if (isF) { const a = $('a[href="#/final"].big'); if (a) a.onclick = e => { e.preventDefault(); startQuiz('final'); }; }
}
function okbar(p) { return `<div class="okbar"><div class="fill ${p >= 90 ? 'g' : p >= 85 ? 'y' : 'r'}" style="width:${p}%"></div><i class="t90" title="%90 hedef barajı"></i><b>%${p}</b></div>`; }

/* ---------- Karne ve 3-2-1 çıkış kartı ---------- */
function renderKarne() {
  const rows = OKEYS.map(k => { const o = S.out[k] || {}; const m = o.mod ? Math.round(100 * o.mod.c / o.mod.t) : null, f = o.fin ? Math.round(100 * o.fin.c / o.fin.t) : null, p = outPct(k); return { k, m, f, p }; });
  const meas = rows.filter(r => r.p !== null), avg = meas.length ? Math.round(meas.reduce((a, r) => a + r.p, 0) / meas.length) : 0;
  const reached = rows.filter(r => r.p !== null && r.p >= 90).length;
  const e = S.exit || { l: ['', '', ''], i: ['', ''], q: '' };
  main.innerHTML = `<div class="crumbs no-print"><a href="#/">Ana sayfa</a> › Karne</div><section class="card karne"><h1>📋 Öğrenci Kazanım Karnesi</h1><label class="nm no-print">Adın: <input id="nm" value="${S.name || ''}" placeholder="Ad Soyad"></label><p class="print-only">Öğrenci: <b>${S.name || '...............'}</b> · Tarih: ${new Date().toLocaleDateString('tr-TR')}</p>
  <p>Genel ortalama: <b>%${avg}</b> · %90 hedefe ulaşan kazanım: <b>${reached} / 7</b></p>
  <table class="tbl wide"><thead><tr><th>Kazanım</th><th>Modül testi</th><th>Genel sınav</th><th>Durum (hedef %90)</th></tr></thead><tbody>${rows.map(r => `<tr><td><b>${r.k}</b><br><small>${KAZANIM[r.k]}</small></td><td>${r.m === null ? '—' : '%' + r.m}</td><td>${r.f === null ? '—' : '%' + r.f}</td><td>${r.p === null ? 'Henüz ölçülmedi' : okbar(r.p)}<small>${r.p !== null ? (r.p >= 90 ? '✅ Hedef tamam' : '⚠️ Telafi öner.') : ''}</small></td></tr>`).join('')}</tbody></table>
  <div class="mod-sum"><b>Modül en iyi puanları:</b> ${[...MODS.map(m => m.id), 'final'].map(id => `${id === 'final' ? 'Genel' : 'M' + id}: ${S.best[id] !== undefined ? '%' + S.best[id] : '—'}`).join(' · ')}</div>
  <h2>🎟️ 3-2-1 Çıkış Kartı</h2><div class="exit"><div><h4>3 şey öğrendim</h4>${[0, 1, 2].map(i => `<input class="ex" data-g="l" data-i="${i}" value="${e.l[i] || ''}" placeholder="${i + 1}.">`).join('')}</div><div><h4>2 ilginç şey buldum</h4>${[0, 1].map(i => `<input class="ex" data-g="i" data-i="${i}" value="${e.i[i] || ''}" placeholder="${i + 1}.">`).join('')}</div><div><h4>1 sorum var</h4><input class="ex" data-g="q" data-i="0" value="${e.q || ''}" placeholder="Sorum…"></div></div>
  <div class="no-print actions"><button class="btn big" id="sv">💾 Kaydet</button> <button class="btn big" id="pr">🖨️ Karneyi yazdır / PDF</button> <button class="btn ghost danger" id="rs">♻️ Tüm ilerlemeyi sıfırla</button></div></section>`;
  const grab = () => { const x = { l: ['', '', ''], i: ['', ''], q: '' }; $$('.ex', main).forEach(inp => { const g = inp.dataset.g, i = +inp.dataset.i; if (g === 'q') x.q = inp.value; else x[g][i] = inp.value; }); S.exit = x; S.name = $('#nm', main).value; save(); };
  $('#sv').onclick = () => { grab(); toast('💾 Kaydedildi.'); renderKarne(); };
  $('#pr').onclick = () => { grab(); renderKarne(); setTimeout(() => window.print(), 100); };
  $('#rs').onclick = () => { if (confirm('Tüm ilerleme ve karne silinsin mi?')) { localStorage.removeItem(KEY); S = load(); location.hash = '#/'; route(); } };
}

route();
