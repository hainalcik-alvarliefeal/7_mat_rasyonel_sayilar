'use strict';
/* ===== Soru bankası: parametrik (paralel) üreticiler + ders kitabı problemleri ===== */
const KAZANIM = {
  K0: 'Sıfırın anlamını (mutlak/bağıl) ve hazırbulunuşluk becerilerini kullanır.',
  K1: 'Tam sayıları ve yönlü nicelikleri modeller; ℕ ⊂ ℤ ilişkisini açıklar.',
  K2: 'Rasyonel sayıları sayı doğrusunda gösterir; mutlak değeri uzaklık olarak yorumlar.',
  K3: 'Rasyonel sayıları ondalık / devirli ondalık gösterimle ilişkilendirir.',
  K4: 'Rasyonel sayıları karşılaştırır, sıralar; yoğunluk özelliğini açıklar.',
  K5: 'Tam sayılar ve rasyonel sayılarla dört işlemi yapar, problem çözer.',
  K6: 'Üslü ifadeleri ve çok adımlı işlemleri işlem önceliğine göre çözer.'
};
const W = (n, d, msg) => ({ v: R(n, d), msg });
function MC(k, q, ok, wr, steps, fig) {
  const seen = new Set([ok]); const ch = [{ h: ok, ok: 1 }];
  wr.forEach(w => { if (!seen.has(w[0])) { seen.add(w[0]); ch.push({ h: w[0], msg: w[1] }); } });
  return { t: 'mc', k, q, ch: shuf(ch), steps, fig };
}
function IN(k, q, ans, wr, steps, fig, need) {
  ans = R(ans[0], ans[1]);
  return { t: 'in', k, q, ans, wr: (wr || []).filter(w => !req(w.v, ans)), steps, fig, need };
}
const fmtR = x => F(x);

const G = {};

/* ---------- Modül 0 ---------- */
G[0] = [
  () => {
    const abs = [['0 MB internet kotası kaldı', 'Mutlak sıfır: kota tamamen bitti, daha az olamaz.'], ['Tartı 0 kg gösteriyor', 'Mutlak sıfır: hiç kütle yok.'], ['Cüzdanda 0 TL var', 'Mutlak sıfır: hiç para yok.']];
    const rel = [['Hava sıcaklığı 0 °C', 'Bağıl sıfır: suyun donma noktası referans seçilmiştir; −5 °C de vardır.'], ['Milat (0) yılı', 'Bağıl sıfır: takvimde seçilmiş başlangıçtır; MÖ yılları da vardır.'], ['Deniz seviyesi 0 m', 'Bağıl sıfır: seçilen referanstır; deniz altı −8 m olabilir.']];
    const a = Math.random() < .5; const o = pick(a ? abs : rel);
    return MC('K0', `Hangisinde 0 bir <b>${a ? 'mutlak' : 'bağıl'} sıfırdır</b>?`, o[0], (a ? rel : abs).map(w => [w[0], w[1]]), o[1]);
  },
  () => {
    const d = pick([200, 300, 400, 500]), c = pick([5, 6, 8]), p = pick([40, 45, 50]), t = pick([60, 80, 120]);
    const fuel = d * c / 100 * p;
    return IN('K0', `Bir yolculuk ${d} km. Otomobil 100 km'de ${c} L yakıyor, 1 L yakıt ${p} TL, yol/köprü ücretleri toplam ${t} TL. Otomobil yolculuğunun <b>toplam maliyeti kaç TL</b>?`, [fuel + t, 1], [W(fuel, 1, 'Yol/köprü ücretini toplama eklemeyi unuttun.')], `Yakıt: ${d}÷100×${c} = ${d * c / 100} L → ${d * c / 100}×${p} = ${fuel} TL. Toplam: ${fuel} + ${t} = ${fuel + t} TL.`);
  },
  () => MC('K0', '“Sıcaklık 0 °C” için hangisi doğrudur?', '0 °C bağıl bir sıfırdır; 0 °C’nin altında da sıcaklıklar vardır.', [['0 °C’de hiç ısı yoktur.', '0 °C yalnızca suyun donma noktasıdır; ısı yok demek değildir.'], ['Sıcaklık negatif olamaz.', 'Sıcaklık 0 °C’nin altına inebilir (−10 °C gibi).'], ['0 °C, 0 MB ile aynı tür sıfırdır.', '0 MB mutlak sıfırdır (hiç yok); 0 °C bağıldır.']], 'Celsius ölçeğinde sıfır, insanların seçtiği bir başlangıçtır (bağıl sıfır).'),
  () => {
    const a = pick([120, 200, 300, 350, 480]), b = pick([50, 100, 150, 250, 330]);
    return IN('K0', `Zaman çizelgesinde Milat yılı (0) başlangıç alınmıştır. M.Ö. ${a} yılı ile M.S. ${b} yılı arasında kaç yıl vardır?`, [a + b, 1], [W(Math.abs(a - b), 1, 'Milat’ın iki yanında olan yılların farkı, 0’a olan uzaklıkların TOPLAMIDIR.')], `Milat’a uzaklıklar ${a} ve ${b}; zıt yönde olduklarından ${a} + ${b} = ${a + b} yıl.`);
  },
  () => MC('K0', 'Hangi nicelik için <b>negatif değer anlamsızdır</b> (mutlak sıfır vardır)?', 'Kütle (kg)', [['Sıcaklık (°C)', '°C ölçeğinde negatif değerler anlamlıdır (bağıl sıfır).'], ['Deniz seviyesine göre yükseklik', 'Deniz altı konumlar negatif yükseklikle gösterilir.'], ['Milattan önceki yıllar', 'Milat’tan önceki yıllar negatif yönde düşünülür.']], 'Kütle “hiç yok”tan (0 kg) küçük olamaz; bu nedenle mutlak sıfırdır.'),
  () => {
    const [b, d] = pick([[2, 4], [3, 6], [2, 6], [4, 8], [3, 9], [5, 10], [2, 8], [6, 12]]);
    const a = rnd(1, b - 1), c = rnd(1, d - 1); const ans = ra(R(a, b), R(c, d)); const L = Math.max(b, d);
    return IN('K0', `Hesapla: ${fu(a, b)} + ${fu(c, d)} = ?`, ans, [W(a + c, b + d, 'Paydaları eşitlemeden topladın; pay+pay, payda+payda yapılmaz.')], `Paydaları eşitle (ortak payda ${L}): ${F(R(a * L / b, L))}→ ${a * L / b}/${L} + ${c * L / d}/${L} = ${a * L / b + c * L / d}/${L} = ${F(ans)}`, null, 'frac');
  },
  () => {
    const k = pick([25, 35, 45, 55, 65, 75, 85, 15, 5]); const ans = R(k, 100);
    return IN('K0', `0,${String(k).padStart(2, '0')} ondalık sayısını <b>en sade kesir</b> olarak yaz.`, ans, [W(k, 100, 'Kesri sadeleştirmedin (en sade biçim istendi).')], `0,${k} = ${k}/100; pay ve paydayı ${gcd(k, 100)} ile sadeleştir → ${F(ans)}`, null, 'frac');
  }
];

/* ---------- Modül 1 ---------- */
G[1] = [
  () => {
    const a = rnd(5, 15), b = rnd(6, 20);
    return IN('K1', `Deringöz su altı aracı deniz seviyesinin ${a} m <b>altında</b>, araştırma ekibi deniz seviyesinin ${b} m <b>üstündeki</b> bir noktada. Aralarındaki düşey uzaklık kaç metredir?`, [a + b, 1], [W(Math.abs(b - a), 1, 'Araç ve ekip 0’ın zıt yanlarında; uzaklık farkları değil, 0’a uzaklıkların TOPLAMIDIR.')], `Araç ${MN}${a}, ekip +${b}. 0’a uzaklıklar ${a} ve ${b} → ${a} + ${b} = ${a + b} m.`);
  },
  () => {
    const a = rnd(2, 6), b = rnd(1, 3);
    return IN('K1', `Bir apartmanda zemin kat 0, otopark katları −1, −2, −3 şeklindedir. Asansör ${a}. kattan ${b}. otopark katına (−${b}) iniyor. <b>Kaç kat</b> iner?`, [a + b, 1], [W(a - b, 1, 'Negatif kat sayısı 0’ın altında olduğundan, kat sayısını toplayarak bulursun (zemin kat da geçilir).')], `${a} → 0 arası ${a} kat, 0 → ${MN}${b} arası ${b} kat: ${a} + ${b} = ${a + b} kat.`);
  },
  () => {
    const n = rnd(2, 6), s = rnd(1, 4), tot = n * s, a = rnd(1, tot - 1), b = tot - a;
    return IN('K1', `Çekirge sayı doğrusunda ${MN}${a} noktasından +${b} noktasına <b>${n} eşit sıçrayışla</b> ulaşıyor. Her sıçrayış kaç birimdir?`, [s, 1], [W(Math.abs(b - a), n, 'Toplam yol b − a değil; −a ile +b arasındaki uzaklık a + b’dir.')], `Toplam yol ${a} + ${b} = ${tot} birim. ${tot} ÷ ${n} = ${s}.`);
  },
  () => MC('K1', 'Hangi ifade <b>doğrudur</b>?', 'ℕ ⊂ ℤ', [['ℤ ⊂ ℕ', 'Negatif tam sayılar doğal sayı değildir; bu yüzden ℤ, ℕ’nin alt kümesi olamaz.'], ['−3 ∈ ℕ', 'ℕ = {0, 1, 2, …}; −3 doğal sayı değildir.'], ['ℕ ∩ ℤ = {…, −2, −1}', 'Kesişim tüm doğal sayılardır: ℕ ∩ ℤ = ℕ.']], 'Her doğal sayı bir tam sayıdır (ℕ ⊂ ℤ); ama −1, −2 gibi tam sayılar doğal sayı değildir.'),
  () => MC('K1', '0 sayısı için hangisi doğrudur?', '0 ne pozitif ne negatiftir; işaretsizdir.', [['0 pozitif bir tam sayıdır.', '0 pozitif sayıların başlangıcıdır ama pozitif değildir.'], ['0 negatif bir tam sayıdır.', '0 negatif de değildir.'], ['0 tam sayı değildir.', '0 hem doğal sayıdır hem tam sayıdır.']], '0, pozitif ve negatif tam sayıları ayıran başlangıç noktasıdır ve işaretsizdir.'),
  () => {
    let a; do { const s = new Set(); while (s.size < 4) s.add(rnd(-9, 9)); a = [...s]; } while (a.filter(x => x < 0).length < 2);
    const mn = Math.min(...a);
    return MC('K1', `Hangisi <b>en küçük</b> tam sayıdır? (${a.join('; ').replace(/-/g, MN)})`, sgn(mn),
      a.filter(x => x !== mn).map(x => [sgn(x), x < 0 ? 'Negatif sayılarda mutlak değeri büyük olan DAHA KÜÇÜKTÜR.' : 'Her pozitif sayı ve 0, negatif sayılardan büyüktür.']),
      `Sayı doğrusunda en solda olan en küçüktür: ${sgn(mn)}.`);
  },
  () => {
    const n = rnd(2, 15);
    return IN('K1', `${MN}${n} sayısının <b>zıttı</b> kaçtır?`, [n, 1], [W(-n, 1, 'Zıt sayı, 0’a göre simetriğidir; işaret değişir.'), W(1, -n, 'Zıt sayı ile ters sayıyı karıştırdın.')], `${MN}${n} ile ${n} sayı doğrusunda 0’a eşit uzaklıktadır → zıttı ${n}.`);
  }
];

/* ---------- Modül 2 ---------- */
G[2] = [
  () => {
    const [a, b] = pick([[3, 4], [5, 6], [7, 3], [2, 9], [11, 5], [1, 8]]);
    return IN('K2', `|${fu(-a, b)}| ifadesinin değeri kaçtır?`, [a, b], [W(-a, b, 'Mutlak değer uzaklıktır; negatif olamaz.')], `${MN}${a}/${b} sayısının 0’a uzaklığı ${a}/${b}.`);
  },
  () => {
    let x; do { x = rnd(370, 428) / 2; } while (x === 200);
    const e = Math.abs(x - 200);
    return IN('K2', `Kahve paketleme makinesi paketleri 200 g hedef kütleye göre doldurur. Bir paket ${dc(x)} g geldi. <b>Hata miktarı |x − 200| kaç gramdır?</b>`, R(Math.round(e * 10), 10), [], `|${dc(x)} − 200| = |${dc(x - 200).replace('-', MN)}| = ${dc(e)} g.`, null, 'dec');
  },
  () => {
    const a = rnd(1, 3), b = rnd(2, 8);
    return IN('K2', `AVM’de otopark katları −1, −2, −3 şeklindedir. Asansör ${MN}${a}. kattan ${b}. kata çıkıyor. İki kat arası uzaklık |${MN}${a} − ${b}| <b>kaç katıdır?</b>`, [a + b, 1], [W(b - a, 1, '−a − b işleminde uzaklık |−a − b| = a + b olur; negatifin işaretine dikkat.')], `|${MN}${a} − ${b}| = |${MN}${a + b}| = ${a + b}.`);
  },
  () => {
    const n = rnd(2, 9);
    return MC('K2', 'Hangisi <b>tanımsızdır</b>?', `<span class="fr"><span>${n}</span><span>0</span></span>`, [[`<span class="fr"><span>0</span><span>${n}</span></span>`, 'Pay 0 ise sonuç 0’dır: 0 ÷ ' + n + ' = 0, tanımlıdır.'], [`<span class="fr"><span>${n}</span><span>${n}</span></span>`, 'Aynı sayıların oranı 1’dir.'], [`<span class="fr"><span>0</span><span>${MN}${n}</span></span>`, '0 ÷ (−' + n + ') = 0, tanımlıdır.']], `Payda 0 olamaz; çünkü “${n} ÷ 0 = ?” için 0 ile çarpınca ${n} yapan sayı yoktur.`);
  },
  () => {
    const [a, b] = pick([[3, 4], [5, 2], [7, 3], [1, 6], [4, 5]]); const s = pick([1, -1]);
    return IN('K2', `Sayı doğrusunun 0 noktasına ayna konuldu. Salyangoz ${F([s * a, b])} noktasında. Aynadaki <b>yansıması hangi sayıdır?</b>`, [-s * a, b], [W(b, s * a, 'Ayna zıt sayıyı verir (ters sayıyı değil).'), W(s * a, b, 'Yansıma, salyangozun yeri değil; 0’a göre simetriğidir.')], `Yansıma = zıt sayı = ${F([-s * a, b])}.`);
  },
  () => {
    const k = rnd(1, 5), p = rnd(3, 6);
    return IN('K2', `${MN}${k} ile ${MN}${k - 1} arası ${p} eş parçaya bölünüyor. ${MN}${k}’ya <b>en yakın</b> bölme noktası hangi rasyonel sayıdır?`, R(-(k * p - 1), p), [W(-(k * p + 1), p, `−${k}’dan −${k - 1}’e giderken sayı büyür; −${k}’ya ${1}/${p} EKLENİR.`)], `Her parça 1/${p}. ${MN}${k} + 1/${p} = ${MN}${k * p - 1}/${p}.`, null, 'frac');
  },
  () => {
    const [a, b] = pick([[2, 3], [5, 4], [7, 2], [1, 5]]);
    return IN('K2', `|x| = ${fu(a, b)} eşitliğini sağlayan x değerlerinin <b>toplamı</b> kaçtır?`, [0, 1], [W(2 * a, b, 'x’in iki değeri vardır: +a/b ve −a/b; zıt sayıların toplamı 0’dır.')], `x = ${F([a, b])} veya x = ${F([-a, b])}; toplamları 0.`);
  }
];

/* ---------- Modül 3 ---------- */
G[3] = [
  () => {
    const b = pick([4, 5, 8, 20, 25, 40]); let a; do { a = rnd(1, b * 2); } while (gcd(a, b) !== 1);
    return IN('K3', `${fu(a, b)} rasyonel sayısını <b>ondalık gösterim</b> olarak yaz.`, [a, b], [], `Paydayı 10’un kuvvetine tamamla veya böl: ${a} ÷ ${b} = ${decHTML([a, b])}.`, null, 'dec');
  },
  () => {
    const b = pick([6, 9, 12, 15, 7, 11, 14, 8, 20, 25, 40, 18, 24, 50]); const a = rnd(1, b * 2 - 1); const x = R(a, b);
    const fin = isFinite10(x); const sad = x[1] !== b;
    return MC('K3', `${fu(a, b)} sayısının ondalık gösterimi nasıl olur?`, fin ? 'Sonlu ondalık' : 'Devirli ondalık',
      [[fin ? 'Devirli ondalık' : 'Sonlu ondalık', fin ? `Sadeleşmiş payda ${x[1]} yalnız 2 ve 5 çarpanlı: sonlu olur.${sad ? ' (Önce sadeleştirmelisin.)' : ''}` : `Sadeleşmiş payda ${x[1]} = ${primeFactors(x[1]).join('×')}; 2 ve 5’ten farklı asal çarpan var → devirli.${sad ? '' : ''}`]],
      `Önce sadeleştir: ${F(x)}. Payda ${x[1]} = ${primeFactors(x[1]).join(' × ')} → ${fin ? 'yalnız 2 ve 5 → sonlu' : '2 ve 5’ten başka asal çarpan → devirli'}. (${decHTML(x)})`);
  },
  () => {
    const type = rnd(0, 2); const r = rnd(1, 2); const m = type === 1 ? 1 : 0;
    const rep = r === 1 ? String(rnd(1, 9)) : String(rnd(10, 98)); const non = m ? String(rnd(1, 9)) : '';
    const ip = type === 2 ? rnd(1, 5) : 0;
    const val = numTok(`${ip},${non}${rep.split('').map(c => c + '\u0305').join('')}`);
    const wr = [];
    if (r === 1 && !m) wr.push(W(parseInt(rep), 10, 'Payda, devreden basamak sayısı kadar 9’dur (10 değil).'));
    if (m) wr.push(W(parseInt(non + rep) - parseInt(non), 99, 'Devretmeyen 1 basamak için paydaya bir 0 eklenir: 9 yerine 90.'), W(parseInt(non + rep), 90, 'Payda doğru (90) ama payda “sayının tamamı − devretmeyen kısım” yapılmalı.'));
    return IN('K3', `${ip},${non}${ov(rep)} devirli ondalık sayısını <b>a/b biçiminde</b> yaz.`, val, wr, `Formül: (sayının tamamı − devretmeyen kısım) / (devreden kadar 9, devretmeyen kadar 0). Sonuç: ${F(val)}.`, null, 'frac');
  },
  () => MC('K3', `0,${ov('9')} sayısı hakkında hangisi doğrudur?`, '1’e eşittir (0,9̅ = 1).', [['1’den küçüktür, çünkü 0,999… < 1.', '10x − x = 9 ve 3×(1/3)=3×0,3̅ = 0,9̅ yöntemleri bunun 1 olduğunu gösterir.'], ['1’e en yakın sayıdır ama 1 değildir.', '0,9̅ ile 1 arasında başka bir sayı yoktur; yoğunluk gereği iki farklı sayı arasında sayı olurdu.'], ['Rasyonel sayı değildir.', '0,9̅ = 9/9 = 1 rasyoneldir.']], 'x = 0,9̅ ise 10x = 9,9̅; 10x − x = 9 → x = 1.'),
  () => {
    const a = rnd(1, 8), b = rnd(1, 9 - a); const ans = R(a + b, 9);
    return IN('K3', `0,${ov(a)} + 0,${ov(b)} işleminin sonucu kaçtır? (Kesir olarak yaz.)`, ans, [W(a + b, 18, 'Paydaları toplamadın mı? 9 + 9 değil; paydalar aynı kalır.')], `0,${a}̅ = ${a}/9, 0,${b}̅ = ${b}/9 → ${a + b}/9 = ${F(ans)}.`, null, 'frac');
  },
  () => {
    const [a, b] = pick([[1, 7], [3, 7], [1, 13], [5, 11], [2, 7]]); const e = decExp(R(a, b)); const n = rnd(20, 60);
    return IN('K3', `${fu(a, b)} = ${decHTML([a, b])}… Ondalık açılımın <b>${n}. basamağındaki rakam</b> kaçtır?`, [parseInt(e.rep[(n - 1) % e.rep.length]), 1], [], `Devreden kısım ${e.rep} (${e.rep.length} basamak). ${n} mod ${e.rep.length} = ${n % e.rep.length} → rakam ${e.rep[(n - 1) % e.rep.length]}.`);
  },
  () => {
    const bad = [3, 6, 7, 9, 11, 12, 13, 15], good = [2, 4, 5, 8, 10, 16, 20, 25, 40, 50];
    const mk = q => { let a; do { a = pick([1, 3, 7, 9, 11, 13]); } while (gcd(a, q) !== 1); return a; };
    const q = pick(bad), ok = `${mk(q)}/${q}`;
    const wr = shuf(good).slice(0, 3).map(g => [`${mk(g)}/${g}`, `Payda ${g} yalnız 2 ve 5 çarpanlı; 10’un kuvvetine tamamlanır → sonlu ondalık.`]);
    return MC('K3', 'Hangi sadeleşmiş kesir <b>sonlu ondalık sayıya çevrilemez</b>?', ok, wr, `${q} = ${primeFactors(q).join(' × ')} → 2 ve 5’ten başka asal çarpan var.`);
  }
];

/* ---------- Modül 4 ---------- */
G[4] = [
  () => {
    let a, b, c, d; do { b = rnd(3, 9); d = rnd(3, 9); a = rnd(1, b - 1); c = rnd(1, d - 1); } while (b === d || a * d === b * c);
    const big = a * d > b * c;
    return MC('K4', `${fu(a, b)} ve ${fu(c, d)} sayılarından hangisi <b>büyüktür</b>?`, big ? F([a, b]) : F([c, d]), [[big ? F([c, d]) : F([a, b]), 'Paydası büyük olan kesir büyük olmaz; paydaları eşitleyerek karşılaştır.'], ['Eşittir', 'Çapraz çarpımlar a·d ve b·c farklı, kesirler eşit değil.']], `Payda eşitleme: ${a}×${d} = ${a * d} ve ${c}×${b} = ${c * b}. ${a * d > b * c ? 'İlki' : 'İkincisi'} büyük.`);
  },
  () => {
    let a, b, c, d; do { b = rnd(2, 8); d = rnd(2, 8); a = rnd(1, 3 * b); c = rnd(1, 3 * d); } while (a * d === b * c);
    const sm = a * d > b * c ? [c, d] : [a, b], bg = a * d > b * c ? [a, b] : [c, d];
    return MC('K4', `${fu(-a, b)} ve ${fu(-c, d)} sayılarından hangisi <b>küçüktür</b>?`, F([-bg[0], bg[1]]), [[F([-sm[0], sm[1]]), 'Negatif sayılarda mutlak değeri büyük olan DAHA KÜÇÜKTÜR (ters sıralama).']], `Mutlak değerler ${F(sm)} ve ${F(bg)}; ${F(bg)} daha büyük olduğundan ${MN}${F(bg)} daha küçüktür.`);
  },
  () => {
    const pool = [[3, 5], [13, 20], [5, 8], [7, 10], [2, 3], [17, 25], [3, 4], [7, 9], [11, 15]];
    const s = shuf(pool).slice(0, 3).map(x => R(x[0], x[1])); const show = x => isFinite10(x) && Math.random() < .5 ? decHTML(x) : F(x);
    const mx = s.reduce((m, x) => rlt(m, x) ? x : m);
    const labels = s.map(show);
    return MC('K4', `Hangisi <b>en büyük</b> rasyonel sayıdır?`, labels[s.indexOf(mx)], s.filter(x => x !== mx).map(x => [labels[s.indexOf(x)], 'Sayıları ortak paydaya veya ondalığa çevirmeden karşılaştırdın; hepsini aynı biçime getir.']), `Ondalığa çevir: ${s.map(x => decHTML(x)).join(' ; ')}. En büyüğü ${decHTML(mx)}.`);
  },
  () => {
    const pairs = [[[1, 2], [1, 3]], [[1, 4], [1, 5]], [[-1, 2], [-1, 3]], [[2, 3], [3, 4]], [[-3, 4], [-2, 3]]]; const [x, y] = pick(pairs);
    const mid = rm(ra(x, y), [1, 2]);
    return IN('K4', `${F(x)} ile ${F(y)} <b>tam ortasındaki</b> rasyonel sayıyı bul.`, mid, [], `(${F(x)} + ${F(y)}) ÷ 2 = ${F(mid)}. İki rasyonel sayı arasında sonsuz tane rasyonel sayı vardır (yoğunluk).`, null, 'frac');
  },
  () => {
    const [a, b] = pick([[1, 2], [2, 3], [-1, 3], [0, 1], [-3, 4]]);
    return MC('K4', `${F([a, b])} ile ${F(ra([a, b], [1, 10]))} sayıları arasında <b>kaç rasyonel sayı</b> vardır?`, 'Sonsuz tane', [['Hiç yok', 'Tam sayıların aksine rasyonel sayılar yoğundur; aralarında hep başka biri bulunur.'], ['Bir tane (ortadaki)', 'Ortadaki sayıdan sonra yine aralarında yeni sayılar bulunur.'], ['Payda sayısı kadar', 'Payda büyüdükçe daha çok sayı yazabilirsin; sayı sınırsızdır.']], 'Ortalama alma işlemi bitmez: (x+y)/2 yine rasyoneldir ve x ile y arasındadır. Bu yoğunluk özelliğidir.');
  },
  () => {
    let a, b, c, d; do { b = rnd(10, 20); d = rnd(8, 20); a = rnd(b / 2 + 1 | 0, b - 1); c = rnd(d / 2 + 1 | 0, d - 1); } while (b === d || a * d === b * c);
    const n1 = pick(['Elif', 'Zeynep', 'Defne']), n2 = pick(['Mert', 'Kaan', 'Emir']); const big = a * d > b * c;
    return MC('K4', `Basketbol serbest atışlarında ${n1} ${b} atışta ${a}, ${n2} ${d} atışta ${c} isabet ettirdi. <b>Hangisi daha başarılıdır?</b>`, big ? n1 : n2, [[big ? n2 : n1, 'Yalnız isabet sayısına ya da atış sayısına baktın; başarı oranı isabet/atış kesridir.']], `${a}/${b} ve ${c}/${d} → ${a}×${d}=${a * d} ile ${c}×${b}=${c * b}: ${big ? n1 : n2} daha başarılı.`);
  },
  () => {
    const pool = [[5, 9], [4, 7], [7, 12], [6, 13], [8, 15], [9, 16], [5, 11], [3, 5], [7, 11], [4, 9]]; const [p, q] = shuf(pool).slice(0, 2);
    const dp = rabs(rs(R(p[0], p[1]), [1, 2])), dq = rabs(rs(R(q[0], q[1]), [1, 2]));
    if (req(dp, dq)) return G[4][6]();
    const pc = rlt(dp, dq);
    return MC('K4', `${fu(p[0], p[1])} ve ${fu(q[0], q[1])} sayılarından hangisi <b>1/2’ye daha yakındır</b>?`, F(pc ? p : q), [[F(pc ? q : p), 'Yarıma yakınlık için pay, paydanın yarısına yakın olmalıdır: |a/b − 1/2| küçük olanı seç.']], `|${F(p)} − 1/2| = ${F(dp)}, |${F(q)} − 1/2| = ${F(dq)}; küçük olan 1/2’ye yakın.`);
  }
];

/* ---------- Modül 5 ---------- */
G[5] = [
  () => {
    const a = rnd(2, 12), b = rnd(2, 12), c = rnd(2, 9);
    return IN('K5', `Hesapla: ${a} + (${MN}${b}) − (${MN}${c}) = ?`, [a - b + c, 1], [W(a - b - c, 1, '−(−c) = +c: eksi önündeki eksi çıkarmayı toplamaya çevirir (zıttını ekle).')], `${a} − ${b} + ${c} = ${a - b + c}.`);
  },
  () => {
    const B = rnd(20, 80), h = B + rnd(10, 60), y = rnd(10, 90); const ans = B - h + y;
    return IN('K5', `Mert’in dijital yemek kartında ${B} TL var. ${h} TL’lik alışveriş yapınca bakiye eksiye düşüyor, sonra ${y} TL yüklüyor. <b>Son bakiye kaç TL?</b> (Eksi bakiye borçtur.)`, [ans, 1], [W(Math.abs(ans), 1, 'Bakiye eksi olabilir; işareti unuttun.'), W(B - h - y, 1, 'Yükleme bakiyeyi artırır (+).')], `${B} − ${h} = ${B - h}; ${B - h} + ${y} = ${ans} TL.`);
  },
  () => {
    const cs = [['Tokyo', 9], ['Londra', 0], ['New York', -5], ['Los Angeles', -8], ['Sydney', 10], ['İstanbul', 3]]; const [a, b] = shuf(cs).slice(0, 2); const d = Math.abs(a[1] - b[1]);
    const u = x => `UTC${x[1] >= 0 ? '+' : MN}${Math.abs(x[1])}`;
    return IN('K5', `${a[0]} (${u(a)}) ve ${b[0]} (${u(b)}) saat dilimleri arasında <b>kaç saat fark</b> vardır?`, [d, 1], [W(Math.abs(a[1] + b[1]), 1, 'Çıkarma: büyük − (negatif) = büyük + |negatif|. İşareti değiştirip toplamalısın.')], `|${sgn(a[1])} − (${sgn(b[1])})| = ${d} saat.`);
  },
  () => {
    let b, d, a, c; do { b = rnd(2, 6); d = rnd(2, 6); a = rnd(1, 5) * pick([1, -1]); c = rnd(1, 5) * pick([1, -1]); } while (b === d);
    const ans = ra(R(a, b), R(c, d));
    return IN('K5', `Hesapla: ${fu(a, b)} + ${c < 0 ? '(' : ''}${fu(c, d)}${c < 0 ? ')' : ''} = ?`, ans, [W(a + c, b + d, 'Paydaları eşitlemeden topladın.')], `Ortak payda ${b * d / gcd(b, d)} → ${F(ans)}.`, null, 'frac');
  },
  () => {
    const a = rnd(1, 6) * pick([-1, 1]), b = rnd(2, 7), c = rnd(1, 6) * pick([-1, 1]), d = rnd(2, 7); const ans = rm(R(a, b), R(c, d));
    return IN('K5', `Hesapla: ${fu(a, b)} × ${c < 0 ? '(' : ''}${fu(c, d)}${c < 0 ? ')' : ''} = ?`, ans, [W(-ans[0], ans[1], 'İşareti yanlış belirledin: aynı işaretliler + , zıt işaretliler − sonuç verir.')], `Önce işaret: ${ans[0] < 0 ? 'zıt işaretli → negatif' : 'aynı işaretli → pozitif'}; ${Math.abs(a)}×${Math.abs(c)} / ${b}×${d} → ${F(ans)}.`, null, 'frac');
  },
  () => {
    const L = rnd(2, 6), [p, q] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4]]); const ans = R(L * q, p);
    return IN('K5', `Zehra Teyze ${L} L sirkeyi ${fu(p, q)} L’lik şişelere dolduruyor. <b>Kaç şişe</b> doldurur? (${L} ÷ ${fu(p, q)})`, ans, [W(L * p, q, 'Bölmede İKİNCİ kesri ters çevirip çarparsın; ters çevirmeyi unuttun.')], `${L} ÷ ${p}/${q} = ${L} × ${q}/${p} = ${F(ans)} şişe.`, null, 'frac');
  },
  () => {
    const b = rnd(2, 5), e = pick([2, 4]); const t = rnd(0, 1);
    if (t) { const ee = rnd(2, 4); const v = (-b) ** ee; return IN('K6', `(${MN}${b})<sup>${ee}</sup> ifadesinin değerini bul.`, [v, 1], [W(-v, 1, 'Parantez içindeki eksi de kuvvete katılır: (−' + b + ')^' + ee + ' = ' + (v > 0 ? 'pozitif (çift kuvvet)' : 'negatif (tek kuvvet)') + '.')], `(${MN}${b}) ${ee} kez çarpılır: ${v}.`); }
    const v = -(b ** e);
    return IN('K6', `${MN}${b}<sup>${e}</sup> ifadesinin değerini bul.`, [v, 1], [W(-v, 1, 'Negatif sayının çift kuvvetinde parantez dışındaki eksiyi unuttun: −3² = −(3·3) = −9.')], `−${b}${e === 2 ? '²' : '⁴'} = −(${Array(e).fill(b).join('×')}) = ${v}.`);
  },
  () => {
    if (Math.random() < .5) { const n = rnd(3, 8); return IN('K6', `Bir bakteri her saat ikiye bölünüyor. Başlangıçta 1 bakteri varsa <b>${n}. saat sonunda</b> kaç bakteri olur? (2<sup>${n}</sup>)`, [2 ** n, 1], [W(2 * n, 1, '2ⁿ = 2×2×…×2 (n tane); 2·n değil.')], `2^${n} = ${2 ** n}.`); }
    const n = rnd(2, 5); return IN('K6', `1 m yükseklikten bırakılan top her sıçramada önceki yüksekliğin yarısı kadar çıkıyor. <b>${n}. sıçramadaki yükseklik kaç metredir?</b> (1/2)<sup>${n}</sup>`, [1, 2 ** n], [W(1, 2 * n, '(1/2)ⁿ: hem pay hem payda kuvvetlenir; paydayı 2·n yapmak yanlış.')], `(1/2)^${n} = 1/${2 ** n}.`, null, 'frac');
  },
  () => {
    const a = rnd(2, 4), b = rnd(1, 6), c = rnd(6, 9), d = rnd(1, 5); const num = a * a - b, den = c - d; const ans = R(num, den);
    return IN('K6', `Hesapla: <span class="fr"><span>${a}<sup>2</sup> − ${b}</span><span>${c} − ${d}</span></span> = ?`, ans, [W((a - b), den, 'Üssü işleme katmadın: ' + a + '² = ' + a * a + '.'), W(num - d, c, 'Kesir çizgisi parantez gibidir: pay ve paydayı AYRI hesapla.')], `Pay: ${a * a} − ${b} = ${num}; payda: ${c} − ${d} = ${den}. ${num}/${den} = ${F(ans)}.`, null, 'frac');
  }
];

/* ---------- Ders kitabı problemleri (Tema Sonu / “Neler Öğrendik?”) ---------- */
const TB = [
  () => IN('K2', '<b>(s. 114) Lale makro fotoğrafı:</b> Makro lensle çekilen laleler için en net odak uzaklığı 90 mm’dir. Fotoğrafçı lensi x = 86,5 mm’ye ayarlarsa odak hatası |x − 90| kaç mm olur?', R(35, 10), [W(-35, 10, 'Hata (uzaklık) negatif olamaz; mutlak değer al.')], '|86,5 − 90| = |−3,5| = 3,5 mm.', NL({ min: 84, max: 96, div: 1, pts: [{ v: 86.5, label: 'x=86,5', col: '#e11d48' }, { v: 90, label: '90', col: '#16a34a' }], arrows: [{ from: 86.5, to: 90, label: '|x−90|' }] }), 'dec'),
  () => IN('K3', `<b>(s. 114) Bal peteği:</b> Kenar uzunluğu 8,${ov('27')} mm olan iki düzgün altıgen petek birbirine bir kenarıyla yapışıktır. Bu birleşik şeklin <b>çevre uzunluğu kaç mm</b>dir? (Kesir veya devirli ondalık yaz.)`, R(910, 11), [W(6 * 91 * 2, 11, 'İki altıgen 12 kenar eder ama ortak kenar içeridedir: çevre 10 kenar.'), W(546, 11, 'Çevre 10 kenardır (6 değil).')], `8,27̅ = (827−8)/99 = 819/99 = 91/11. Çevre = 10 × 91/11 = 910/11 = 82,${ov('72')}`, null),
  () => IN('K6', '<b>(s. 114) İp problemi:</b> Bir ipin her defasında o anki uzunluğunun 3/4’ü kesiliyor. 4 kesimden sonra kalan ip, ilk ipin <b>kaçta kaçı</b>dır?', R(1, 256), [W(81, 256, 'Kesilen oranı hesapladın; kalan her defasında 1 − 3/4 = 1/4’tür.'), W(1, 16, '(1/4)⁴ = 1/4·1/4·1/4·1/4 = 1/256.')], 'Her kesimde 1/4 kalır: (1/4)^4 = 1/256.', null, 'frac'),
  () => {
    const reg = [['Marmara', 4], ['Ege', 6], ['Akdeniz', null], ['İç Anadolu', -1], ['Karadeniz', 5], ['D. Anadolu', -9], ['G.D. Anadolu', 1]];
    const bw = 66, s = 9; let g = '<svg viewBox="0 0 560 260" class="nl"><line x1="20" y1="120" x2="550" y2="120" stroke="#334155" stroke-width="2"/>';
    reg.forEach((r, i) => {
      const x = 30 + i * 76; if (r[1] === null) { g += `<rect x="${x}" y="60" width="${bw - 10}" height="60" fill="#fde68a" stroke="#d97706" stroke-dasharray="4"/><text x="${x + 28}" y="95" text-anchor="middle" font-size="22" font-weight="700">?</text>`; }
      else { const h = Math.abs(r[1]) * s; g += `<rect x="${x}" y="${r[1] >= 0 ? 120 - h : 120}" width="${bw - 10}" height="${h}" fill="${r[1] >= 0 ? '#2563eb' : '#7c3aed'}"/><text x="${x + 28}" y="${r[1] >= 0 ? 114 - h : 134 + h}" text-anchor="middle" font-size="13" font-weight="700">${sgn(r[1])}</text>`; }
      g += `<text x="${x + 28}" y="${r[1] !== null && r[1] < 0 ? 120 - 6 : 252}" text-anchor="middle" font-size="10.5">${r[0]}</text>`;
    });
    return IN('K5', '<b>(s. 115) Türkiye bölgeleri, Ocak 2025 sıcaklık ortalamaları (°C):</b> Grafikte 7 bölgenin sıcaklığı gösterilmiştir. 7 bölgenin sıcaklık ortalaması 2 °C ise <b>Akdeniz Bölgesi’nin sıcaklığı kaç °C</b>dir?', [8, 1], [W(2, 1, 'Ortalama 2; toplam 7×2 = 14’tür. Diğer bölgelerin toplamını çıkar.'), W(-8, 1, 'Toplamı 14 − 6 = 8; işaret hatası yaptın.')], 'Toplam = 7 × 2 = 14. Bilinenlerin toplamı: 4 + 6 + (−1) + 5 + (−9) + 1 = 6. Akdeniz = 14 − 6 = 8 °C.', g + '</svg>');
  },
  () => MC('K4', '<b>(s. 115) Lastik basınç uyarısı:</b> Bir otomobilde ön lastikler için uyarı lambası 2,2 – 2,3 bar aralığının, arka lastikler için 2,1 – 2,2 bar aralığının DIŞINDA yanmaktadır. Her iki lastikte de basınç 2,19 bar ölçülüyor. <b>Hangi lastikler için lamba yanar?</b>', 'Yalnız ön lastikler', [['Yalnız arka lastikler', '2,19, [2,1 ; 2,2] aralığındadır (2,1 < 2,19 < 2,2) → arka lamba yanmaz.'], ['Hem ön hem arka lastikler', 'Arka için 2,19 aralıkta olduğundan lamba yanmaz.'], ['Hiçbiri', 'Ön için 2,19 < 2,2 olduğundan aralık dışıdır → ön lamba yanar.']], '2,19 < 2,2 → ön aralığın (2,2–2,3) dışında. 2,1 < 2,19 < 2,2 → arka aralığın içinde. Yalnız ön lastikler için lamba yanar.', NL({ min: 2.05, max: 2.35, div: 0, lab: false, pts: [{ v: 2.1, label: '2,1', col: '#16a34a' }, { v: 2.2, label: '2,2', col: '#16a34a' }, { v: 2.3, label: '2,3', col: '#16a34a' }, { v: 2.19, label: '2,19', col: '#e11d48', dy: 30 }] })),
  () => IN('K5', '<b>(s. 116) Sarı ve pembe kartlar:</b> Her kartın bir yüzündeki tam sayı diğer yüzündekinin zıttıdır. Sarı kartın ön yüzündeki a için −5 < a < −1, pembe kartın ön yüzündeki b için 2 ≤ b ≤ 4’tür. <b>a · b çarpımı en az kaç olabilir?</b>', [-16, 1], [W(-4, 1, 'En küçük çarpım için mutlak değerleri en BÜYÜK, işaretleri zıt sayıları seç: a = −4, b = 4.'), W(16, 1, 'Zıt işaretli iki sayının çarpımı negatiftir.')], 'a ∈ {−4, −3, −2}, b ∈ {2, 3, 4}. Çarpım en küçük: (−4)·4 = −16.'),
  () => {
    const A = -3.5, B = -1 / 3; const fig = NL({ min: -4, max: 1.5, div: 1, h: 150, y: 100, pts: [{ v: A, label: 'A', col: '#2563eb', dy: 22 }, { v: B, label: 'B', col: '#2563eb', dy: 22 }], extra: (sx, y) => `<rect x="${sx(A)}" y="${y - 50}" width="${sx(B) - sx(A)}" height="50" fill="#bfdbfe" fill-opacity=".55" stroke="#2563eb" stroke-width="2"/><text x="${sx(A) - 6}" y="${y - 54}" class="nlp" fill="#2563eb">D</text><text x="${sx(B) + 6}" y="${y - 54}" class="nlp" fill="#2563eb">C</text><text x="${sx(A) + 6}" y="${y - 20}" font-size="11">−7/2</text>`, lab: true });
    return IN('K2', '<b>(s. 116) Dikdörtgenin dönmesi:</b> ABCD dikdörtgeninin A ve B köşeleri sayı doğrusunda sırasıyla −7/2 ve −1/3 noktalarındadır; dikdörtgen doğrunun üstündedir ve |BC| = 5/6 birimdir. Dikdörtgen B noktası etrafında <b>saat yönünde 90°</b> döndürülürse C köşesi sayı doğrusunun hangi rasyonel noktasına gelir?', [1, 2], [W(-7, 6, 'Saat yönünde dönüşte yukarı bakan kenar sağa (pozitif yöne) yatar; −1/3’ten 5/6 SAĞA gidilir.')], 'BC yukarıdan sağa yatar: C = −1/3 + 5/6 = −2/6 + 5/6 = 3/6 = 1/2.', fig, 'frac');
  },
  () => IN('K6', '<b>(s. 116) Çok adımlı işlem:</b> Eş parçalara ayrılmış sayı doğrusunda A = −1/2, B = 1/4 ve C = 1 noktalarıdır. <b>1 − A/B + 2/C</b> işleminin sonucu kaçtır?', [5, 1], [W(1, 1, '−(−2) = +2 olmalı: 1 − (−2) = 3.'), W(3, 1, '2/C = 2/1 = 2’yi eklemeyi unuttun.')], 'A ÷ B = (−1/2) ÷ (1/4) = −2. 1 − (−2) + 2/1 = 1 + 2 + 2 = 5.', NL({ min: -2, max: 2, div: 4, pts: [{ v: -0.5, label: 'A', col: '#e11d48' }, { v: 0.25, label: 'B', col: '#16a34a' }, { v: 1, label: 'C', col: '#7c3aed' }] }))
];
/* Frayer tabanlı kavram soruları */
const FQ = [
  () => MC('K2', '<b>Frayer – Hatalı örnek bulma:</b> “Rasyonel sayı” kavramı için hangisi <b>hatalı örnektir</b>?', `<span class="fr"><span>5</span><span>0</span></span>`, [[`${MN}3`, 'Tam sayılar a/1 biçiminde yazılır; rasyoneldir.'], [`0,25`, '0,25 = 1/4 rasyoneldir.'], [`<span class="fr"><span>0</span><span>7</span></span>`, '0/7 = 0 rasyoneldir.']], 'Rasyonel sayı a/b (a, b ∈ ℤ, b ≠ 0). Paydası 0 olan ifade tanımsızdır → rasyonel sayı değildir.'),
  () => MC('K3', '<b>Frayer – Kavram tamamlama:</b> “Devirli ondalık gösterim” için hangisi bir <b>özelliktir</b>?', 'Paydası (sadeleşmiş) 2 ve 5’ten başka asal çarpan içeren rasyonel sayılar devirli ondalık yazılır.', [['Her devirli ondalık sayı irrasyoneldir.', 'Devirli ondalıklar a/b biçiminde yazılabilir; rasyoneldir.'], ['0,3̅ = 3/10’dur.', '0,3̅ = 3/9 = 1/3; payda devreden kadar 9’dur.'], ['Devreden basamak yoktur.', 'Devirli ondalıkta bir rakam grubu sonsuza dek tekrarlanır.']], 'Devirli ondalık: sonsuz tekrar eden rakam grubu içerir ve a/b biçiminde yazılabilir.')
];

function buildQuiz(mod) {
  if (mod === 'final') {
    const extra = [G[0][5], G[1][0], G[2][3], G[3][1], G[4][0], G[5][2]];
    return [...TB.map(f => f()), ...FQ.map(f => f()), ...extra.map(f => f())];
  }
  return G[mod].map(f => f());
}
