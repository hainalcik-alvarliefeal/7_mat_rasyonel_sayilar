'use strict';
/* ===== Ders içerikleri: CPA (Somut–Görsel–Soyut), Frayer ve telafi kartları ===== */
const FR = (c, pre, opts, ok, post, props, items) => ({ c, def: { pre, opts, ok, post }, props, items: items.map(([h, o]) => ({ h, ok: !!o })) });
const sec = (cpa, h, html) => ({ cpa, h, html });
const SIM = (name, title) => `<div class="sim"><div class="sim-t">🎮 ${title}</div><div data-sim="${name}"></div></div>`;
const BOX = (h, t) => `<div class="box"><b>${h}</b> ${t}</div>`;
const fr = fu;

const MODS = [
  {
    id: 0, icon: '🧭', title: 'Hazırbulunuşluk ve “Sıfırın Anlamı” Laboratuvarı', k: ['K0'],
    intro: 'Bu modülde karşılaştırma yaparak karar vermeyi ve sıfırın her yerde aynı başlangıcı göstermediğini keşfedeceksin.',
    sections: [
      sec('Somut', 'Seyahat Ederken Tasarruf Et', `<p>Aynı yolculuğu otomobille ya da hızlı trenle (YHT) yapabilirsin. Doğru karar için <b>tüm maliyetleri</b> (yakıt, yol, köprü, bilet) hesaplayıp karşılaştırmalısın. Kaydırıcıları değiştir ve hangi yolun daha ucuz olduğunu bul.</p>${SIM('seyahat', 'Otomobil mi, YHT mi?')}${BOX('Not:', 'Maliyetler örnek değerlerdir; öğrenme amacıyla değiştirebilirsin.')}`),
      sec('Görsel', 'Her sıfır aynı başlangıcı mı gösterir?', `<p><b>Mutlak sıfır:</b> “hiç yok”u gösterir (0 kg, 0 MB, 0 TL). Bunun altı (negatifi) anlamsızdır.<br><b>Bağıl sıfır:</b> insanların seçtiği bir başlangıçtır (0 °C, Milat 0 yılı, deniz seviyesi). Altında değerler vardır: −5 °C, M.Ö. 300, −8 m.</p>${SIM('sifirsinif', 'Sürükle-bırak sınıflandırma')}`),
      sec('Soyut', 'Frayer ile pekiştir', `<div data-frayer="0"></div>`)
    ],
    frayer: FR('Bağıl sıfır', 'Bağıl sıfır, başlangıç noktasının', ['seçilen bir referansa göre belirlendiği', 'hiçbir şeyin bulunmadığı', 'her zaman pozitif olduğu'], 0, 'sıfırdır.', ['Altında negatif değerler vardır.', 'Ölçeğe göre yeri değişebilir (°C ve °F).', 'Karşılaştırma için referans noktasıdır.'], [['0 °C sıcaklık', 1], ['Milat 0 yılı', 1], ['Deniz seviyesi 0 m', 1], ['0 kg tartı', 0], ['0 MB internet', 0]]),
    remedy: ['<b>Soru:</b> Tarihte M.Ö. 200 ile M.S. 300 arasında kaç yıl vardır?', '<b>1.</b> Milat bağıl sıfırdır; iki yanında yıllar olabilir.', '<b>2.</b> Zıt yönlerde olduğundan uzaklıklar toplanır.', '<b>3.</b> 200 + 300 = <b>500 yıl</b>.']
  },
  {
    id: 1, icon: '🌊', title: 'Tam Sayılar ve Yönlü Nicelikler', k: ['K1'],
    intro: 'Yönlü niceliklerle (deniz altı/üstü, kat, sıçrama) tam sayıları modelleyeceksin.',
    sections: [
      sec('Somut', 'Deniz seviyesi ve apartman katları', `<p>Deringöz su altı aracı deniz seviyesinin <b>8 m altında</b> (−8), araştırma ekibi <b>10 m üstünde</b> (+10). Zıt yönde olduklarından aralarındaki uzaklık 8 + 10 = 18 m olur.</p>${SIM('dikey', 'Dikey deniz seviyesi')}${SIM('apartman', 'Apartman ve otopark/sığınak katları')}`),
      sec('Görsel', 'Sayı doğrusunda zıplayan çekirge', `<p>Çekirge −5’ten +7’ye eşit sıçrayışlarla ulaşmak istiyor. Toplam yol <b>12 birim</b> olduğundan sıçrayış büyüklüğü 12’nin bir çarpanı olmalıdır (1, 2, 3, 4, 6, 12).</p>${SIM('cekirge', 'Çekirge sıçrayışları')}`),
      sec('Soyut', 'Kümeler: ℕ ⊂ ℤ ve 0’ın işareti', `<p>ℕ = {0, 1, 2, 3, …} doğal sayılar, ℤ = {…, −2, −1, 0, 1, 2, …} tam sayılar. Her doğal sayı bir tam sayıdır: <b>ℕ ⊂ ℤ</b>. <b>0</b> ne pozitif ne negatiftir (işaretsiz).</p>${SIM('kume', 'ℕ ⊂ ℤ Venn şeması')}<div data-frayer="1"></div>`)
    ],
    frayer: FR('Tam sayı', 'Tam sayılar; doğal sayılar ile bunların', ['zıtlarından oluşan sayılar kümesidir', 'çarpmaya göre tersleridir', 'karesi olan sayılardır'], 0, '(ℤ).', ['ℕ ⊂ ℤ', '0 işaretsizdir', 'Sayı doğrusunda eşit aralıklı noktalardır'], [['−7', 1], ['0', 1], ['12', 1], ['3/4', 0], ['0,5', 0]]),
    remedy: ['<b>Soru:</b> Çekirge −4’ten +8’e 3 eşit sıçrayışla ulaşıyor. Sıçrayış kaç birim?', '<b>1.</b> Toplam yol = 4 + 8 = 12 birim (zıt yönde 0’a uzaklıklar toplanır).', '<b>2.</b> Eşit sıçrayış: 12 ÷ 3.', '<b>3.</b> Her sıçrayış <b>4 birim</b>.']
  },
  {
    id: 2, icon: '🐌', title: 'Rasyonel Sayılar ve Mutlak Değer', k: ['K2'],
    intro: 'Rasyonel sayıyı a/b (b ≠ 0) biçiminde tanıyacak, sayı doğrusunda göstermeyi ve mutlak değeri uzaklık olarak yorumlamayı öğreneceksin.',
    sections: [
      sec('Görsel', 'Ayna ve salyangoz', `<p>Sayı doğrusunda 0’a ayna koyarsak bir sayının yansıması onun <b>zıttı</b>dır. Ardışık iki tam sayı arasını payda kadar eş parçaya bölerek rasyonel sayıları yerleştirebiliriz.</p>${SIM('ayna', 'Ayna simülasyonu')}${SIM('bol', 'Eş parçaya bölme aracı')}`),
      sec('Soyut', 'Tanımsızlık laboratuvarı', `<p>a/b yazılabilmesi için <b>b ≠ 0</b> olmalıdır. 0/8 = 0 iken 8/0 <b>tanımsızdır</b>.</p>${SIM('tanimsiz', '0/8 ve 8/0')}`),
      sec('Somut', 'Mutlak değer = uzaklık', `<p>|x| sayının 0’a uzaklığıdır: |−3/4| = 3/4. Hedefe uzaklık için |x − hedef| kullanılır.</p>${SIM('kahve', 'Kahve paketleme makinesi (hedef 200 g)')}${SIM('asansor', 'AVM asansör uzaklık hesaplayıcı')}<div data-frayer="2"></div>`)
    ],
    frayer: FR('Rasyonel sayı', 'Rasyonel sayı, a ve b birer tam sayı ve b ≠ 0 olmak üzere', ['a/b biçiminde yazılabilen sayıdır', 'yalnızca kesirli sayılardır', 'paydası 0 olabilen sayıdır'], 0, '.', ['Tam sayılar rasyoneldir (a/1).', 'Ondalık ve devirli ondalık sayılar rasyoneldir.', 'Payda asla 0 olamaz.'], [['−3/4', 1], ['0,25', 1], ['5', 1], ['8/0', 0], ['0/0', 0]]),
    remedy: ['<b>Soru:</b> Kahve paketi 193,5 g geldi, hedef 200 g. Hata miktarı?', '<b>1.</b> Hata = |x − 200|.', '<b>2.</b> |193,5 − 200| = |−6,5|.', '<b>3.</b> Mutlak değer uzaklıktır → <b>6,5 g</b>.']
  },
  {
    id: 3, icon: '⚙️', title: 'Rasyonel Sayıların Farklı Temsilleri (Ondalık ve Devirli)', k: ['K3'],
    intro: 'Rasyonel sayıları ondalık / devirli gösterime ve devirli ondalığı tekrar a/b biçimine çevireceksin.',
    sections: [
      sec('Somut', 'Rasyonel Sayı Dönüştürme Makinesi', `<p>Makineye kırmızı top (rasyonel sayı) girer, mavi top (ondalık gösterim) çıkar. <b>Kural:</b> Sadeleşmiş paydada yalnız 2 ve 5 asal çarpanı varsa ondalık gösterim <b>sonlu</b>, başka asal çarpan varsa <b>devirli</b>dir.</p>${SIM('donus', 'Dönüştürme makinesi + analizör')}`),
      sec('Soyut', 'Devirli ondalığı a/b’ye çevirme formülü', `<p><b>Kesir = (Sayının tamamı − Devretmeyen kısım) / (Devreden kadar 9, devretmeyen kadar 0)</b></p><p>Örnek: 2,3${ov('45')} = (2345 − 23) / 9900 = 2322/9900 = 129/550.</p>${SIM('formul', 'Formül atölyesi')}`),
      sec('Görsel', '0,9̅ = 1 ispatı (3 strateji)', `${SIM('ispat', 'Üç farklı ispat')}<div data-frayer="3"></div>`)
    ],
    frayer: FR('Devirli ondalık gösterim', 'Devirli ondalık gösterimde bir rakam grubu', ['sonsuza dek tekrar eder', 'yalnızca bir kez yazılır', 'hiç yazılmaz'], 0, '.', ['Rasyonel sayıdır; a/b biçiminde yazılır.', 'Paydada 2 ve 5’ten farklı asal çarpan vardır.', 'Devir çizgisi tekrar eden rakamların üstüne çizilir.'], [[`0,${ov('3')}`, 1], [`1,2${ov('45')}`, 1], ['0,25', 0], ['0,125', 0]]),
    remedy: ['<b>Soru:</b> 0,3̅ devirli ondalık sayısını kesir olarak yaz.', '<b>1.</b> Devreden 1 basamak (3), devretmeyen yok.', '<b>2.</b> Pay: 3 − 0 = 3; payda: bir tane 9 = 9.', '<b>3.</b> 3/9 = <b>1/3</b>.']
  },
  {
    id: 4, icon: '📊', title: 'Karşılaştırma, Sıralama ve Yoğunluk', k: ['K4'],
    intro: 'Rasyonel sayıları farklı stratejilerle karşılaştırıp sıralayacak ve yoğunluk özelliğini keşfedeceksin.',
    sections: [
      sec('Somut', 'Karşılaştırma stratejileri', `<p><b>Payda eşitleme</b> (paydalar aynıysa payı büyük olan büyük), <b>pay eşitleme</b> (paylar aynıysa paydası küçük olan büyük), <b>yarıma/bütüne yakınlık</b>, ve negatiflerde <b>ters sıralama</b> (Mor karton negatif, Sarı karton onun pozitif eşi).</p>${SIM('karsilastir', 'Karşılaştırma aracı')}`),
      sec('Görsel', 'Sıralama simülatörü', `<p>Gezegen sıcaklıkları, okyanus derinlikleri ve serbest atış başarısını küçükten büyüğe sırala.</p>${SIM('siralama', 'Sıralama oyunu')}`),
      sec('Soyut', 'Yoğunluk özelliği', `<p>İki rasyonel sayı arasında <b>sonsuz</b> rasyonel sayı vardır. Ortalama alarak yeni bir sayı bulursun ve bu hiç bitmez.</p>${SIM('yogun', 'Zoom yapılabilen sayı doğrusu')}<div data-frayer="4"></div>`)
    ],
    frayer: FR('Yoğunluk özelliği', 'Rasyonel sayılarda yoğunluk, iki farklı rasyonel sayı arasında', ['her zaman başka rasyonel sayılar bulunması', 'hiç sayı bulunmaması', 'yalnızca bir sayı bulunması'], 0, 'demektir.', ['Aralarında sonsuz sayıda rasyonel sayı vardır.', '(x + y)/2 ortalaması aralarındadır.', 'Tam sayılarda böyle bir özellik yoktur.'], [['1/2 ile 2/3 arasında 7/12 vardır', 1], ['−1 ile 0 arasında −1/2 vardır', 1], ['0 ile 1 arasında hiç rasyonel sayı yoktur', 0], ['2 ile 3 arasında yalnız 5/2 vardır', 0]]),
    remedy: ['<b>Soru:</b> 3/8 ve 2/5 hangisi büyük?', '<b>1.</b> Ortak payda 40: 3/8 = 15/40, 2/5 = 16/40.', '<b>2.</b> Paydalar aynı → payı büyük olan büyük.', '<b>3.</b> 16/40 > 15/40 ⇒ <b>2/5 büyük</b>.']
  },
  {
    id: 5, icon: '🧮', title: 'Tam Sayılar ve Rasyonel Sayılarla İşlemler, Çok Adımlı İşlemler', k: ['K5', 'K6'],
    intro: 'Toplama, çıkarma, çarpma, bölme, üslü ifadeler ve işlem önceliğini modellerle öğreneceksin.',
    sections: [
      sec('Somut', 'Sayma pulları ve sayı doğrusu okları', `<p>(+) ve (−) pulları bir sıfır çifti oluşturur. <b>Çıkarma = zıttını ekleme:</b> a − b = a + (−b).</p>${SIM('pul', 'Pul + ok modeli')}${SIM('yemek', 'Mert’in dijital yemek kartı')}${SIM('utc', 'UTC saat dilimleri')}${SIM('iklim', 'İklim sıcaklık farkları')}`),
      sec('Görsel', 'Çarpma ve bölme', `<p><b>Çarpma:</b> aynı işaretli → (+), zıt işaretli → (−). <b>Bölme:</b> ikinci kesri ters çevirip çarp.</p>${SIM('klima', 'Klima kumandası ile çarpma örüntüsü')}${SIM('sirke', 'Zehra Teyze’nin sirke şişeleri')}`),
      sec('Soyut', 'Üslü ifadeler ve işlem önceliği', `<p>2<sup>n</sup> = 2×2×…×2 (n tane). (1/2)<sup>n</sup> = 1/2<sup>n</sup>. <b>(−3)² = 9</b> ama <b>−3² = −9</b>. İşlem önceliği: parantez / kesir çizgisi → üs → çarpma-bölme → toplama-çıkarma.</p>${SIM('us', 'Bakteri ve zıplayan top')}${SIM('parantez', 'Parantez farkı dedektörü')}${SIM('coklu', 'Kesir çizgili çok adımlı işlemler')}<div data-frayer="5"></div>`)
    ],
    frayer: FR('Üslü ifade', 'aⁿ üslü ifadesinde a tabanı', ['n kez kendisiyle çarpmak', 'n ile çarpmak', 'n’ye bölmek'], 0, 'demektir.', ['(−3)² = 9, −3² = −9', '(1/2)ⁿ = 1ⁿ/2ⁿ', 'Önce üs, sonra çarpma-bölme yapılır.'], [['2³ = 8', 1], ['(−3)² = 9', 1], ['−3² = 9', 0], ['2³ = 6', 0]]),
    remedy: ['<b>Soru:</b> −4² ile (−4)² değerlerini bul.', '<b>1.</b> −4² : üs yalnız 4’e uygulanır → −(4×4) = −16.', '<b>2.</b> (−4)² : eksi tabana dahil → (−4)(−4) = 16.', '<b>3.</b> Sonuç: <b>−16</b> ve <b>16</b>.']
  }
];
