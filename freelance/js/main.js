/* ── İMECE — freelancer pazaryeri demo ───────────────────
   Tüm veri bu dosyada tek yerde; canlı sitede aynı alanlar
   yönetim panelinden / API'den gelir. Backend yok: sipariş,
   ilan, teklif ve formlar yalnızca arayüz gösterimidir.      */
(function () {
  'use strict';

  /* ── VERİ ────────────────────────────────────────────── */
  var CATS = [
    { id: 'tasarim',     ad: 'Grafik & Tasarım',    ikon: 'bi-palette',        c: '#e0457b', c2: '#ff8a5c', adet: 214 },
    { id: 'yazilim',     ad: 'Yazılım & Teknoloji', ikon: 'bi-code-slash',     c: '#3d3bf3', c2: '#19b5fe', adet: 187 },
    { id: 'pazarlama',   ad: 'Dijital Pazarlama',   ikon: 'bi-graph-up-arrow', c: '#0b8f63', c2: '#63c46a', adet: 96 },
    { id: 'yazi',        ad: 'Yazı & Çeviri',       ikon: 'bi-translate',      c: '#b5603a', c2: '#f0a23c', adet: 74 },
    { id: 'video',       ad: 'Video & Animasyon',   ikon: 'bi-camera-reels',   c: '#7a2ff7', c2: '#e24bb4', adet: 58 },
    { id: 'ses',         ad: 'Ses & Müzik',         ikon: 'bi-soundwave',      c: '#0e7490', c2: '#2bb8d6', adet: 33 },
    { id: 'danismanlik', ad: 'İş & Danışmanlık',    ikon: 'bi-briefcase',      c: '#23254a', c2: '#5d6078', adet: 61 },
    { id: 'egitim',      ad: 'Eğitim & Özel Ders',  ikon: 'bi-mortarboard',    c: '#c8402f', c2: '#f0913c', adet: 45 }
  ];

  var SERVICES = [
    { id: 1,  cat: 'tasarim',     ikon: 'bi-vector-pen',      baslik: 'Markanız için özgün logo ve kurumsal kimlik tasarlarım', satici: 'Elif K.',   av: '#e0457b', ust: true,  puan: 4.9, yorum: 132, gun: 3, fiyat: 2400, yanit: '1 sa',  zamaninda: 99, tekrar: 41, etiket: 'logo kurumsal kimlik amblem marka' },
    { id: 2,  cat: 'yazilim',     ikon: 'bi-window-sidebar',  baslik: 'İşletmeniz için hızlı, mobil uyumlu kurumsal web sitesi kurarım', satici: 'Mert A.',   av: '#3d3bf3', ust: true,  puan: 5.0, yorum: 87,  gun: 7, fiyat: 5900, yanit: '2 sa',  zamaninda: 97, tekrar: 29, etiket: 'web sitesi site kurumsal wordpress' },
    { id: 3,  cat: 'pazarlama',   ikon: 'bi-search',          baslik: 'Teknik SEO denetimi yapar, öncelik sıralı eylem planı çıkarırım', satici: 'Zeynep T.', av: '#0b8f63', ust: true,  puan: 4.8, yorum: 64,  gun: 3, fiyat: 1800, yanit: '3 sa',  zamaninda: 95, tekrar: 22, etiket: 'seo google arama denetim' },
    { id: 4,  cat: 'pazarlama',   ikon: 'bi-instagram',       baslik: 'Aylık sosyal medya içerik takvimi ve 12 gönderi tasarımı hazırlarım', satici: 'Deniz Y.',  av: '#f0913c', ust: false, puan: 4.7, yorum: 48,  gun: 5, fiyat: 2900, yanit: '2 sa',  zamaninda: 94, tekrar: 17, etiket: 'sosyal medya instagram gönderi post içerik' },
    { id: 5,  cat: 'yazi',        ikon: 'bi-translate',       baslik: 'İngilizce–Türkçe teknik ve hukuki metin çevirisi yaparım', satici: 'Selin D.',  av: '#b5603a', ust: true,  puan: 4.9, yorum: 203, gun: 1, fiyat: 450,  yanit: '30 dk', zamaninda: 100, tekrar: 76, etiket: 'çeviri tercüme ingilizce' },
    { id: 6,  cat: 'video',       ikon: 'bi-film',            baslik: 'Reels ve Shorts için altyazılı, dinamik video kurgusu yaparım', satici: 'Kaan Ö.',   av: '#7a2ff7', ust: false, puan: 4.8, yorum: 39,  gun: 2, fiyat: 900,  yanit: '1 sa',  zamaninda: 96, tekrar: 14, etiket: 'video kurgu montaj reels sosyal medya' },
    { id: 7,  cat: 'yazilim',     ikon: 'bi-file-earmark-spreadsheet', baslik: 'Otomatik Excel raporu, makro ve stok takip tablosu hazırlarım', satici: 'Burak Ş.',  av: '#0e7490', ust: false, puan: 4.9, yorum: 58,  gun: 2, fiyat: 750,  yanit: '1 sa',  zamaninda: 98, tekrar: 26, etiket: 'excel tablo makro rapor stok' },
    { id: 8,  cat: 'ses',         ikon: 'bi-mic',             baslik: 'Reklam ve tanıtım filminiz için profesyonel seslendirme yaparım', satici: 'Aras B.',   av: '#23254a', ust: true,  puan: 5.0, yorum: 91,  gun: 1, fiyat: 600,  yanit: '45 dk', zamaninda: 100, tekrar: 38, etiket: 'seslendirme dublaj reklam ses' },
    { id: 9,  cat: 'yazilim',     ikon: 'bi-calendar-check',  baslik: 'Güzellik merkeziniz için online randevulu web sitesi kurarım', satici: 'İpek N.',   av: '#e24bb4', ust: false, puan: 4.6, yorum: 21,  gun: 10, fiyat: 4900, yanit: '4 sa',  zamaninda: 92, tekrar: 6,  etiket: 'web sitesi randevu güzellik kuaför' },
    { id: 10, cat: 'danismanlik', ikon: 'bi-clipboard-data',  baslik: 'Yatırımcı sunumu için iş planı ve 3 yıllık finansal projeksiyon hazırlarım', satici: 'Onur G.',   av: '#5d6078', ust: true,  puan: 4.9, yorum: 34,  gun: 7, fiyat: 6500, yanit: '3 sa',  zamaninda: 97, tekrar: 11, etiket: 'iş planı finans sunum danışmanlık' },
    { id: 11, cat: 'tasarim',     ikon: 'bi-box-seam',        baslik: 'Ürün ambalajı ve etiket tasarımını baskıya hazır teslim ederim', satici: 'Naz E.',    av: '#ff8a5c', ust: false, puan: 4.8, yorum: 27,  gun: 4, fiyat: 1900, yanit: '2 sa',  zamaninda: 93, tekrar: 9,  etiket: 'ambalaj etiket katalog broşür baskı' },
    { id: 12, cat: 'egitim',      ikon: 'bi-easel',           baslik: 'Birebir Python dersi veririm: sıfırdan veri analizine', satici: 'Tolga R.',  av: '#c8402f', ust: false, puan: 5.0, yorum: 45,  gun: 1, fiyat: 500,  yanit: '1 sa',  zamaninda: 99, tekrar: 31, etiket: 'python ders eğitim yazılım özel ders' }
  ];

  /* Paket içerikleri kategoriye göre; canlı sitede satıcı kendi yazar. */
  var PKG = {
    tasarim:     [['2 özgün taslak', '2 revizyon', 'PNG ve JPG teslim'], ['4 özgün taslak', 'Sınırsız revizyon', 'Vektörel kaynak dosya', 'Renk ve yazı tipi kılavuzu'], ['6 özgün taslak', 'Sınırsız revizyon', 'Tüm kaynak dosyalar', 'Kartvizit ve sosyal medya seti', 'Aşamalı ödeme']],
    yazilim:     [['Tek sayfa / tek modül', '1 revizyon', 'Kurulum kılavuzu'], ['5 sayfaya kadar', '3 revizyon', 'Yönetim paneli', '30 gün destek'], ['Sınırsız sayfa', 'Sınırsız revizyon', 'Özel modül', '90 gün destek', 'Aşamalı ödeme']],
    pazarlama:   [['Temel analiz', '1 revizyon', 'PDF rapor'], ['Ayrıntılı analiz', 'Rakip karşılaştırması', '2 revizyon', '30 dk görüşme'], ['Tam kapsamlı çalışma', 'Aylık takip', 'Sınırsız revizyon', 'Haftalık rapor']],
    yazi:        [['500 kelimeye kadar', '1 revizyon'], ['2.000 kelimeye kadar', '2 revizyon', 'Terim sözlüğü'], ['5.000 kelimeye kadar', 'Sınırsız revizyon', 'İkinci göz kontrolü', 'Yeminli tercüman onayı']],
    video:       [['60 sn’ye kadar', 'Altyazı', '1 revizyon'], ['3 video', 'Altyazı ve müzik', '2 revizyon'], ['8 video', 'Hareketli grafik', 'Sınırsız revizyon', 'Kapak görselleri']],
    ses:         [['100 kelimeye kadar', 'WAV teslim', '1 revizyon'], ['300 kelimeye kadar', 'Müzik altyapısı', '2 revizyon'], ['1.000 kelimeye kadar', 'Ticari kullanım hakkı', 'Sınırsız revizyon', 'Aynı gün teslim']],
    danismanlik: [['Ön değerlendirme', '45 dk görüşme'], ['Tam rapor', '2 görüşme', '2 revizyon'], ['Rapor ve sunum', 'Sınırsız görüşme', 'Yatırımcı provası', 'Aşamalı ödeme']],
    egitim:      [['1 ders (60 dk)', 'Ders notları'], ['4 ders', 'Ödev ve geri bildirim', 'Ders kayıtları'], ['10 ders', 'Kişisel çalışma planı', 'Proje danışmanlığı', 'Mesajla soru desteği']]
  };
  var PKG_AD = ['Temel', 'Standart', 'Premium'];
  var PKG_KAT = [1, 1.8, 3.2];

  var JOBS = [
    { id: 1, cat: 'yazilim',     baslik: 'Kuaför salonu sitesine online randevu ve SMS bildirim modülü', aciklama: 'Mevcut WordPress sitemize çalışan bazlı randevu takvimi ve randevudan bir saat önce SMS hatırlatma eklenecek.', min: 3900, max: 7700, gun: 14, zaman: '2 saat önce', teklif: 7, sahibi: 'Derya S.', acil: false },
    { id: 2, cat: 'pazarlama',   baslik: 'Google Ads arama ağı ve Meta reklam kampanyalarının kurulumu', aciklama: 'Mobilya mağazamız için dönüşüm takibi dahil kampanya kurulumu ve ilk ay optimizasyonu istiyoruz.', min: 4000, max: 8800, gun: 30, zaman: '5 saat önce', teklif: 4, sahibi: 'Hakan P.', acil: false },
    { id: 3, cat: 'tasarim',     baslik: 'Yeni açılan kahve dükkânı için logo, menü ve bardak tasarımı', aciklama: 'Sade ve sıcak bir dil arıyoruz. Açılış üç hafta sonra; logo öncelikli, menü ve bardak ikinci aşamada.', min: 5000, max: 9000, gun: 10, zaman: 'Dün', teklif: 12, sahibi: 'Ece M.', acil: true },
    { id: 4, cat: 'yazilim',     baslik: 'Stok takip ve “kime hangi iş yapıldı” listesi için Excel çözümü', aciklama: 'Atölyemizde 300 kalem ürün var. Giriş–çıkış, kritik stok uyarısı ve müşteri bazlı iş geçmişi tek dosyada olsun.', min: 500, max: 1500, gun: 7, zaman: 'Dün', teklif: 9, sahibi: 'Yusuf K.', acil: false },
    { id: 5, cat: 'yazi',        baslik: 'E-ticaret sitesi için 40 ürün açıklaması (Türkçe ve İngilizce)', aciklama: 'Doğal kozmetik ürünleri. Her ürün için 120 kelimelik SEO uyumlu açıklama ve İngilizce karşılığı.', min: 2000, max: 3500, gun: 7, zaman: '2 gün önce', teklif: 6, sahibi: 'Melis A.', acil: false }
  ];

  var HOW = {
    isveren: [
      { ikon: 'bi-search',       h: 'Hizmeti bul ya da ilan ver', p: 'Hazır paketlerden seçin ya da ihtiyacınızı yazın; uzmanlar ortalama 2 saatte teklif getirir.' },
      { ikon: 'bi-shield-lock',  h: 'Güvenle öde', p: 'Tutar emanete alınır. Büyük işlerde ödemeyi aşamalara bölebilirsiniz.' },
      { ikon: 'bi-chat-dots',    h: 'Mesajlaş, takip et', p: 'Dosya paylaşın, ilerlemeyi sipariş ekranından izleyin. Her şey kayıt altında.' },
      { ikon: 'bi-check2-circle', h: 'Teslim al, onayla', p: 'İşi inceleyin, gerekirse revizyon isteyin. Onayladığınızda ödeme uzmana geçer.' }
    ],
    freelancer: [
      { ikon: 'bi-person-vcard', h: 'Profilini doğrula', p: 'Kimlik ve IBAN doğrulaması bir kez yapılır; profiline doğrulanmış rozeti gelir.' },
      { ikon: 'bi-megaphone',    h: 'Hizmet yayınla, teklif ver', p: 'Paketlerini oluştur ya da açık ilanlara teklif ver. İkisi de ücretsiz.' },
      { ikon: 'bi-box-seam',     h: 'İşi teslim et', p: 'Ödemenin emanette beklediğini bilerek çalış. Teslimi sipariş ekranından yap.' },
      { ikon: 'bi-wallet2',      h: 'Kazancını çek', p: 'Onaydan sonra 24 saat içinde IBAN’ına geçer. Alt çekim limiti yok.' }
    ]
  };

  var REVIEWS = [
    { ad: 'Derya S.', rol: 'Kuaför salonu sahibi', av: '#e0457b', metin: 'Randevu sistemini iki aşamada yaptırdım. İlk aşamayı görmeden paranın tamamı çıkmadı; bu yüzden içim rahattı.', is: 'Randevulu web sitesi' },
    { ad: 'Hakan P.', rol: 'Mobilya mağazası', av: '#0b8f63', metin: 'İlan verdikten bir saat sonra dört teklif geldi. Profillerde zamanında teslim oranını görmek seçimi çok kolaylaştırdı.', is: 'Reklam kampanyası' },
    { ad: 'Kaan Ö.', rol: 'Video kurgucu', av: '#7a2ff7', metin: 'Müşteri onayladı, ertesi sabah para hesabımdaydı. Komisyonun ne kadar kesileceğini teklif verirken görüyorum.', is: 'Freelancer' }
  ];

  var FAQ = [
    { grup: 'Genel', s: 'imece nedir?', c: 'Freelancer’larla iş verenleri buluşturan bir hizmet pazaryeridir. Hazır hizmet paketi satın alabilir ya da ilan verip teklif toplayabilirsiniz.' },
    { grup: 'Genel', s: 'Aynı hesapla hem iş veren hem freelancer olabilir miyim?', c: 'Evet. Tek hesapla hem hizmet satın alabilir hem de kimlik doğrulamasını tamamlayıp hizmet yayınlayabilirsiniz.' },
    { grup: 'İş verenler', s: 'Ödemem ne zaman freelancer’a geçer?', c: 'Siz teslimatı onayladığınızda. O ana kadar tutar emanette bekler. Aşamalı ödemede her aşama ayrı onaylanır.' },
    { grup: 'İş verenler', s: 'İş teslim edilmezse ya da beğenmezsem ne olur?', c: 'Teslim süresi dolduğu hâlde iş gelmediyse tutarın tamamı iade edilir. Teslim edilen işte anlaşamazsanız hakem dosyayı inceler ve 48 saat içinde karar verir.' },
    { grup: 'İş verenler', s: 'İlan vermek ücretli mi?', c: 'Hayır. İlan vermek, teklif almak ve freelancer’larla mesajlaşmak ücretsizdir.' },
    { grup: 'Freelancer’lar', s: 'Komisyon ne kadar?', c: 'Sipariş tutarının ilk 5.000 ₺’lik kısmından %15, 5.000–25.000 ₺ arasından %10, 25.000 ₺ üzerinden %7. Kayıt ve hizmet yayınlama ücretsizdir.' },
    { grup: 'Freelancer’lar', s: 'Kazancımı ne zaman çekebilirim?', c: 'Sipariş onaylandıktan sonra 24 saat içinde doğrulanmış IBAN’ınıza aktarılır. Müşteri 3 gün içinde yanıt vermezse sipariş otomatik onaylanır.' },
    { grup: 'Güvenlik', s: 'Neden platform dışında anlaşmamalıyım?', c: 'Platform dışındaki ödemelerde emanet, iade ve hakem güvencesi geçerli olmaz. Bu yüzden mesajlarda telefon ve e-posta paylaşımı otomatik gizlenir.' }
  ];

  /* ── YARDIMCILAR ─────────────────────────────────────── */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tl = function (n) { return Math.round(n).toLocaleString('tr-TR') + ' ₺'; };
  var lower = function (s) { return String(s).toLocaleLowerCase('tr'); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  };
  var catOf = function (id) { return CATS.filter(function (c) { return c.id === id; })[0]; };
  var initials = function (ad) { return ad.split(' ').map(function (p) { return p.charAt(0); }).join('').replace('.', '').slice(0, 2).toLocaleUpperCase('tr'); };
  var avatar = function (ad, renk, kucuk) { return '<span class="avatar' + (kucuk ? ' sm' : '') + '" style="--av:' + renk + '" aria-hidden="true">' + esc(initials(ad)) + '</span>'; };
  var round50 = function (n) { return Math.round(n / 50) * 50; };

  /* Azalan komisyon: ilk 5.000 ₺ %15, 25.000 ₺'ye kadar %10, üstü %7 */
  function commission(a) {
    var f = Math.min(a, 5000) * 0.15;
    if (a > 5000) f += (Math.min(a, 25000) - 5000) * 0.10;
    if (a > 25000) f += (a - 25000) * 0.07;
    return f;
  }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 2800);
  }

  /* Favoriler: yalnızca bu tarayıcıda, kolaylık amaçlı */
  var favs = [];
  try { favs = JSON.parse(localStorage.getItem('imece-fav') || '[]'); } catch (e) { favs = []; }
  if (!Array.isArray(favs)) favs = [];
  function saveFavs() { try { localStorage.setItem('imece-fav', JSON.stringify(favs)); } catch (e) { /* özel pencere */ } }

  /* ── NAVBAR ──────────────────────────────────────────── */
  var navbar = $('#navbar'), navToggle = $('#navToggle'), navMobile = $('#navMobile');
  window.addEventListener('scroll', function () { navbar.classList.toggle('is-stuck', window.scrollY > 8); }, { passive: true });
  navToggle.addEventListener('click', function () {
    var open = navMobile.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open);
  });
  navMobile.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { navMobile.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', 'false'); }
  });

  /* ── KATEGORİLER ─────────────────────────────────────── */
  $('#catGrid').innerHTML = CATS.map(function (c) {
    return '<button class="cat reveal" data-cat="' + c.id + '" style="--c:' + c.c + ';--c-sf:color-mix(in srgb,' + c.c + ' 12%, white)">' +
      '<i class="bi ' + c.ikon + '"></i><b>' + c.ad + '</b><span>' + c.adet + ' hizmet</span></button>';
  }).join('');
  $('#catGrid').addEventListener('click', function (e) {
    var b = e.target.closest('.cat');
    if (!b) return;
    state.cat = b.dataset.cat; state.q = '';
    renderServices();
    $('#hizmetler').scrollIntoView();
  });

  /* ── HİZMETLER + FİLTRE ──────────────────────────────── */
  var state = { cat: 'hepsi', q: '', budget: 0, days: 0, sort: 'oneri', ust: false };
  var chips = $('#catChips'), grid = $('#svcGrid');

  function renderChips() {
    var all = [{ id: 'hepsi', ad: 'Tümü' }].concat(CATS);
    chips.innerHTML = all.map(function (c) {
      return '<button class="chip' + (state.cat === c.id ? ' is-active' : '') + '" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + c.ad + '</button>';
    }).join('');
  }

  function filtered() {
    var q = lower(state.q.trim());
    var list = SERVICES.filter(function (s) {
      if (state.cat !== 'hepsi' && s.cat !== state.cat) return false;
      if (state.budget && s.fiyat > state.budget) return false;
      if (state.days && s.gun > state.days) return false;
      if (state.ust && !s.ust) return false;
      if (q && lower(s.baslik + ' ' + s.etiket + ' ' + catOf(s.cat).ad).indexOf(q) === -1) return false;
      return true;
    });
    var by = {
      puan: function (a, b) { return b.puan - a.puan || b.yorum - a.yorum; },
      ucuz: function (a, b) { return a.fiyat - b.fiyat; },
      hizli: function (a, b) { return a.gun - b.gun || a.fiyat - b.fiyat; }
    }[state.sort];
    return by ? list.slice().sort(by) : list;
  }

  function cardHTML(s) {
    var c = catOf(s.cat), on = favs.indexOf(s.id) !== -1;
    return '<article class="svc">' +
      (s.ust ? '<span class="svc-badge"><i class="bi bi-award-fill"></i> Üst düzey</span>' : '') +
      '<button class="fav' + (on ? ' is-on' : '') + '" data-fav="' + s.id + '" aria-pressed="' + on + '" aria-label="Favorilere ekle"><i class="bi ' + (on ? 'bi-heart-fill' : 'bi-heart') + '"></i></button>' +
      '<button class="svc-cover" data-svc="' + s.id + '" style="--c:' + c.c + ';--c2:' + c.c2 + '" aria-label="' + esc(s.baslik) + ' ayrıntıları" tabindex="-1"><i class="bi ' + s.ikon + '"></i></button>' +
      '<div class="svc-body">' +
        '<div class="svc-seller">' + avatar(s.satici, s.av, true) + '<span>' + s.satici + ' <i class="bi bi-patch-check-fill verified" title="Kimliği doğrulandı"></i></span><small>' + c.ad + '</small></div>' +
        '<button class="svc-title" data-svc="' + s.id + '">' + s.baslik + '</button>' +
        '<div class="svc-meta">' +
          '<span class="star"><i class="bi bi-star-fill"></i> ' + s.puan.toLocaleString('tr-TR', { minimumFractionDigits: 1 }) + ' <span style="font-weight:400;color:var(--muted)">(' + s.yorum + ')</span></span>' +
          '<span><i class="bi bi-clock"></i> ' + (s.gun === 1 ? '24 saat' : s.gun + ' gün') + '</span>' +
          '<span><i class="bi bi-lightning-charge"></i> ' + s.yanit + '’te yanıt</span>' +
        '</div>' +
        '<div class="svc-foot"><span>%' + s.zamaninda + ' zamanında</span><span>Başlangıç <b>' + tl(s.fiyat) + '</b></span></div>' +
      '</div></article>';
  }

  function renderServices() {
    renderChips();
    var list = filtered();
    grid.innerHTML = list.map(cardHTML).join('');
    grid.hidden = !list.length;
    $('#svcEmpty').hidden = !!list.length;
    $('#resultCount').textContent = list.length
      ? list.length + ' hizmet' + (state.q ? ' · “' + state.q + '” araması' : '')
      : '';
    var dirty = state.cat !== 'hepsi' || state.q || state.budget || state.days || state.ust || state.sort !== 'oneri';
    $('#fReset').hidden = !dirty;
  }

  chips.addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    state.cat = b.dataset.cat;
    renderServices();
  });
  $('#fBudget').addEventListener('change', function (e) { state.budget = +e.target.value; renderServices(); });
  $('#fDays').addEventListener('change', function (e) { state.days = +e.target.value; renderServices(); });
  $('#fSort').addEventListener('change', function (e) { state.sort = e.target.value; renderServices(); });
  $('#fVerified').addEventListener('change', function (e) { state.ust = e.target.checked; renderServices(); });
  $('#fReset').addEventListener('click', function () {
    state = { cat: 'hepsi', q: '', budget: 0, days: 0, sort: 'oneri', ust: false };
    $('#fBudget').value = '0'; $('#fDays').value = '0'; $('#fSort').value = 'oneri'; $('#fVerified').checked = false;
    $('#heroQuery').value = '';
    renderServices();
  });

  grid.addEventListener('click', function (e) {
    var f = e.target.closest('[data-fav]');
    if (f) {
      var id = +f.dataset.fav, i = favs.indexOf(id);
      if (i === -1) { favs.push(id); toast('Favorilere eklendi'); } else { favs.splice(i, 1); toast('Favorilerden çıkarıldı'); }
      saveFavs(); renderServices();
      return;
    }
    var s = e.target.closest('[data-svc]');
    if (s) openService(+s.dataset.svc);
  });

  /* ── HERO ARAMA ──────────────────────────────────────── */
  var heroMode = 'hizmet', heroQuery = $('#heroQuery');
  $$('.search-tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      heroMode = b.dataset.mode;
      $$('.search-tabs button').forEach(function (x) {
        x.classList.toggle('is-active', x === b);
        x.setAttribute('aria-selected', x === b);
      });
      heroQuery.placeholder = heroMode === 'hizmet' ? 'Örn. logo tasarımı, web sitesi, çeviri…' : 'Örn. Mağazam için ürün fotoğrafı çekimi lazım';
      $('#heroSubmitText').textContent = heroMode === 'hizmet' ? 'Ara' : 'Devam et';
      heroQuery.focus();
    });
  });
  function runSearch(q) {
    state.q = q; state.cat = 'hepsi';
    renderServices();
    $('#hizmetler').scrollIntoView();
  }
  $('#heroSearch').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = heroQuery.value.trim();
    if (heroMode === 'ilan') openWizard(q); else runSearch(q);
  });
  $$('.popular button').forEach(function (b) {
    b.addEventListener('click', function () { heroQuery.value = b.dataset.q; runSearch(b.dataset.q); });
  });

  /* ── İŞ İLANLARI ─────────────────────────────────────── */
  var jobList = $('#jobList');
  function renderJobs() {
    jobList.innerHTML = JOBS.map(function (j) {
      return '<article class="job' + (j.yeni ? ' is-new' : '') + '">' +
        '<div>' +
          '<div class="job-tags"><span class="tag live"><i class="bi bi-circle-fill" style="font-size:7px"></i> Teklif alıyor</span><span class="tag">' + catOf(j.cat).ad + '</span>' +
            (j.acil ? '<span class="tag hot"><i class="bi bi-fire"></i> Acil</span>' : '') + (j.yeni ? '<span class="tag hot">Sizin ilanınız</span>' : '') + '</div>' +
          '<h3>' + esc(j.baslik) + '</h3>' +
          '<p>' + esc(j.aciklama) + '</p>' +
          '<div class="job-info"><span><i class="bi bi-person"></i> ' + esc(j.sahibi) + '</span><span><i class="bi bi-clock-history"></i> ' + j.zaman + '</span><span><i class="bi bi-calendar-event"></i> ' + j.gun + ' gün içinde</span></div>' +
        '</div>' +
        '<div class="job-side"><div><div class="job-budget">' + tl(j.min) + ' – ' + tl(j.max) + '</div><small>' + j.teklif + ' teklif</small></div>' +
          '<button class="btn btn-outline" data-bid="' + j.id + '">Teklif ver</button></div>' +
      '</article>';
    }).join('');
  }
  jobList.addEventListener('click', function (e) {
    var b = e.target.closest('[data-bid]');
    if (b) openBid(+b.dataset.bid);
  });

  /* ── NASIL ÇALIŞIR ───────────────────────────────────── */
  function renderHow(role) {
    $('#howSteps').innerHTML = HOW[role].map(function (s) {
      return '<li><i class="bi ' + s.ikon + '"></i><h3>' + s.h + '</h3><p>' + s.p + '</p></li>';
    }).join('');
  }
  $$('.seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.seg button').forEach(function (x) { x.classList.toggle('is-active', x === b); x.setAttribute('aria-selected', x === b); });
      renderHow(b.dataset.role);
    });
  });

  /* ── KAZANÇ HESAPLAYICI ──────────────────────────────── */
  var calcAmount = $('#calcAmount');
  function renderCalc() {
    var a = +calcAmount.value, fee = commission(a), net = a - fee, flat = a * 0.20, netFlat = a - flat;
    $('#calcAmountOut').textContent = tl(a);
    $('#calcRate').textContent = 'ort. %' + (fee / a * 100).toLocaleString('tr-TR', { maximumFractionDigits: 1 });
    $('#calcFee').textContent = '− ' + tl(fee);
    $('#calcNet').textContent = tl(net);
    $('#barUs').style.width = (net / a * 100) + '%';
    $('#barThem').style.width = (netFlat / a * 100) + '%';
    $('#barUsVal').textContent = tl(net);
    $('#barThemVal').textContent = tl(netFlat);
    $('#calcDiff').textContent = 'Bu işte %20 sabit komisyona göre ' + tl(flat - fee) + ' daha fazla kazanırsın.';
  }
  calcAmount.addEventListener('input', renderCalc);

  /* ── YORUMLAR + SSS ──────────────────────────────────── */
  $('#reviewGrid').innerHTML = REVIEWS.map(function (r) {
    return '<figure class="review reveal" style="margin:0"><div class="stars" aria-label="5 üzerinden 5">★★★★★</div>' +
      '<blockquote>“' + r.metin + '”</blockquote>' +
      '<span class="order"><i class="bi bi-bag-check-fill"></i> Tamamlanan sipariş · ' + r.is + '</span>' +
      '<footer>' + avatar(r.ad, r.av) + '<div><b>' + r.ad + '</b><span>' + r.rol + '</span></div></footer></figure>';
  }).join('');

  (function () {
    var html = '', grup = '';
    FAQ.forEach(function (f) {
      if (f.grup !== grup) { grup = f.grup; html += '<p class="faq-group">' + grup + '</p>'; }
      html += '<details><summary>' + f.s + '</summary><p>' + f.c + '</p></details>';
    });
    $('#faqList').innerHTML = html;
  })();

  /* ── PENCERE ─────────────────────────────────────────── */
  var modal = $('#modal'), body = $('#modalBody');
  function show(html, narrow) {
    body.innerHTML = html;
    modal.classList.toggle('narrow', !!narrow);
    if (!modal.open) modal.showModal();
    body.scrollTop = 0;
  }
  $('#modalClose').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
  body.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) modal.close(); });

  var demoNote = '<p class="m-note"><i class="bi bi-info-circle"></i> Bu bir demo sitedir; gerçek bir işlem yapılmaz, bilgileriniz hiçbir yere gönderilmez.</p>';

  /* Hizmet detayı */
  function openService(id) {
    var s = SERVICES.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    var c = catOf(s.cat), sel = 1;
    show(
      '<div class="d-cover" style="--c:' + c.c + ';--c2:' + c.c2 + '"><i class="bi ' + s.ikon + '"></i></div>' +
      '<div class="d-grid"><div>' +
        '<h2 id="modalTitle">' + s.baslik + '</h2>' +
        '<div class="d-seller">' + avatar(s.satici, s.av) + '<div><strong>' + s.satici + ' <i class="bi bi-patch-check-fill verified" style="color:var(--brand)"></i></strong>' +
          '<small>Kimliği doğrulandı' + (s.ust ? ' · Üst düzey uzman' : '') + ' · ★ ' + s.puan.toLocaleString('tr-TR', { minimumFractionDigits: 1 }) + ' (' + s.yorum + ' değerlendirme)</small></div></div>' +
        '<div class="d-kpis"><div><b>' + s.yanit + '</b><span>ort. yanıt süresi</span></div><div><b>%' + s.zamaninda + '</b><span>zamanında teslim</span></div><div><b>' + s.tekrar + '</b><span>tekrar çalışan müşteri</span></div></div>' +
        '<p class="d-desc">Siparişten önce mesajla ihtiyacınızı anlatabilirsiniz. Ödemeniz, teslimatı onaylayana kadar emanette bekler; teslim süresi aşılırsa tutarın tamamı iade edilir.</p>' +
        '<div class="d-rev">“Söz verdiği günden önce teslim etti, revizyonu da aynı gün yaptı.”<b>★★★★★ · Tamamlanan siparişten</b></div>' +
      '</div>' +
      '<div class="pkg"><div class="pkg-tabs" role="tablist">' + PKG_AD.map(function (ad, i) { return '<button role="tab" data-pkg="' + i + '">' + ad + '</button>'; }).join('') + '</div>' +
        '<div class="pkg-body" id="pkgBody"></div></div></div>'
    );
    function renderPkg() {
      var fiyat = round50(s.fiyat * PKG_KAT[sel]), gun = Math.max(1, Math.round(s.gun * [1, 1.4, 2][sel]));
      $$('.pkg-tabs button', body).forEach(function (b, i) { b.classList.toggle('is-active', i === sel); b.setAttribute('aria-selected', i === sel); });
      $('#pkgBody').innerHTML =
        '<div class="pkg-price">' + tl(fiyat) + '</div>' +
        '<div class="pkg-meta"><span><i class="bi bi-clock"></i> ' + gun + ' gün teslim</span><span><i class="bi bi-shield-check"></i> Emanet ödeme</span></div>' +
        '<ul class="pkg-list">' + PKG[s.cat][sel].map(function (o) { return '<li><i class="bi bi-check2"></i> ' + o + '</li>'; }).join('') + '</ul>' +
        '<button class="btn btn-primary btn-block" id="orderBtn">Sipariş ver · ' + tl(fiyat) + '</button>' +
        '<button class="btn btn-outline btn-block" id="msgBtn"><i class="bi bi-chat-dots"></i> Önce mesaj gönder</button>';
      $('#orderBtn').onclick = function () { openOrder(s, PKG_AD[sel], fiyat, gun); };
      $('#msgBtn').onclick = function () { toast('Demo: canlı sitede mesaj penceresi açılır.'); };
    }
    $('.pkg-tabs', body).addEventListener('click', function (e) {
      var b = e.target.closest('[data-pkg]');
      if (b) { sel = +b.dataset.pkg; renderPkg(); }
    });
    renderPkg();
  }

  function openOrder(s, paket, fiyat, gun) {
    show(
      '<div class="ok-box"><i class="bi bi-shield-fill-check"></i>' +
      '<h2 id="modalTitle">' + tl(fiyat) + ' emanete alındı</h2>' +
      '<p>' + s.satici + ' ile ' + paket + ' paket siparişiniz başladı. Siz onaylayana kadar tutar imece’de bekler.</p>' +
      '<ol class="ok-steps">' +
        '<li class="done"><i class="bi bi-check-lg"></i> Sipariş verildi, ödeme emanette</li>' +
        '<li><i class="bi bi-chat-dots"></i> ' + s.satici + ' çalışmaya başlıyor</li>' +
        '<li><i class="bi bi-box-seam"></i> En geç ' + gun + ' gün içinde teslim</li>' +
        '<li><i class="bi bi-check2-circle"></i> Onayınızla ödeme uzmana geçer</li>' +
      '</ol>' +
      '<button class="btn btn-primary" data-close>Tamam</button>' +
      '<div style="margin-top:18px;display:flex;justify-content:center">' + demoNote + '</div></div>', true);
  }

  /* İlan verme sihirbazı (3 adım) */
  function openWizard(prefill) {
    var d = { baslik: prefill || '', cat: 'tasarim', aciklama: '', butce: '1500-4000', gun: 7 }, step = 1;
    var BUTCE = { '500-1500': 'Küçük iş · 500 – 1.500 ₺', '1500-4000': 'Orta · 1.500 – 4.000 ₺', '4000-10000': 'Büyük · 4.000 – 10.000 ₺', '10000-25000': 'Proje · 10.000 – 25.000 ₺' };
    function bar() { return '<div class="wiz-bar" aria-label="Adım ' + step + ' / 3">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= step ? 'on' : '') + '"></i>'; }).join('') + '</div>'; }
    function render() {
      var h = '<div class="m-pad">' + bar();
      if (step === 1) {
        h += '<h2 id="modalTitle">Ne yaptırmak istiyorsunuz?</h2><p class="m-lead">İlan vermek ücretsiz. İlk teklifler genellikle 2 saat içinde gelir.</p>' +
          '<form class="m-form" id="wizForm"><label class="field"><span>İlan başlığı</span><input name="baslik" required minlength="10" maxlength="90" value="' + esc(d.baslik) + '" placeholder="Örn. Kafem için logo ve menü tasarımı" /></label>' +
          '<div class="field"><span>Kategori</span><div class="pick">' + CATS.map(function (c) {
            return '<label><input type="radio" name="cat" value="' + c.id + '"' + (d.cat === c.id ? ' checked' : '') + ' /><span><i class="bi ' + c.ikon + '"></i> ' + c.ad + '</span></label>';
          }).join('') + '</div></div>' +
          '<p class="form-err" hidden>Başlık en az 10 karakter olmalı.</p>' +
          '<div class="m-actions"><span></span><button class="btn btn-primary" type="submit">Devam <i class="bi bi-arrow-right"></i></button></div></form>';
      } else if (step === 2) {
        h += '<h2 id="modalTitle">Ayrıntılar</h2><p class="m-lead">Ne kadar net yazarsanız teklifler o kadar isabetli olur.</p>' +
          '<form class="m-form" id="wizForm"><label class="field"><span>Açıklama</span><textarea name="aciklama" rows="4" required minlength="20" placeholder="İşin kapsamı, beklentiniz, varsa örnekler…">' + esc(d.aciklama) + '</textarea></label>' +
          '<div class="form-two"><label class="field"><span>Bütçe aralığı</span><select name="butce">' + Object.keys(BUTCE).map(function (k) { return '<option value="' + k + '"' + (d.butce === k ? ' selected' : '') + '>' + BUTCE[k] + '</option>'; }).join('') + '</select></label>' +
          '<label class="field"><span>Teslim süresi</span><select name="gun">' + [3, 7, 14, 30].map(function (g) { return '<option value="' + g + '"' + (d.gun === g ? ' selected' : '') + '>' + g + ' gün içinde</option>'; }).join('') + '</select></label></div>' +
          '<p class="form-err" hidden>Açıklama en az 20 karakter olmalı.</p>' +
          '<div class="m-actions"><button class="btn btn-ghost" type="button" id="wizBack"><i class="bi bi-arrow-left"></i> Geri</button><button class="btn btn-primary" type="submit">Devam <i class="bi bi-arrow-right"></i></button></div></form>';
      } else {
        h += '<h2 id="modalTitle">Kontrol edin, yayınlayın</h2><p class="m-lead">Yayınladıktan sonra da düzenleyebilirsiniz.</p>' +
          '<dl class="summary"><div><dt>Başlık</dt><dd>' + esc(d.baslik) + '</dd></div><div><dt>Kategori</dt><dd>' + catOf(d.cat).ad + '</dd></div><div><dt>Bütçe</dt><dd>' + BUTCE[d.butce].split(' · ')[1] + '</dd></div><div><dt>Süre</dt><dd>' + d.gun + ' gün içinde</dd></div></dl>' +
          '<div class="m-form" style="margin-top:16px">' + demoNote +
          '<div class="m-actions"><button class="btn btn-ghost" type="button" id="wizBack"><i class="bi bi-arrow-left"></i> Geri</button><button class="btn btn-primary" type="button" id="wizPublish"><i class="bi bi-megaphone"></i> İlanı yayınla</button></div></div>';
      }
      show(h + '</div>', true);

      var form = $('#wizForm'), back = $('#wizBack'), pub = $('#wizPublish');
      if (back) back.onclick = function () { if (form) collect(form); step--; render(); };
      if (form) form.onsubmit = function (e) {
        e.preventDefault();
        collect(form);
        if (!form.checkValidity()) { $('.form-err', form).hidden = false; return; }
        step++; render();
      };
      if (pub) pub.onclick = function () {
        var r = d.butce.split('-');
        JOBS.forEach(function (j) { j.yeni = false; });
        JOBS.unshift({ id: Date.now(), cat: d.cat, baslik: d.baslik, aciklama: d.aciklama, min: +r[0], max: +r[1], gun: d.gun, zaman: 'Az önce', teklif: 0, sahibi: 'Siz', acil: false, yeni: true });
        renderJobs();
        show('<div class="ok-box"><i class="bi bi-check-circle-fill"></i><h2 id="modalTitle">İlanınız yayında</h2>' +
          '<p>Uzmanlar teklif gönderdikçe size bildirim gelir. İlanınızı listenin en üstünde görebilirsiniz.</p>' +
          '<button class="btn btn-primary" id="wizSee">İlanımı göster</button>' +
          '<div style="margin-top:18px;display:flex;justify-content:center">' + demoNote + '</div></div>', true);
        $('#wizSee').onclick = function () { modal.close(); $('#ilanlar').scrollIntoView(); };
      };
      var first = $('input:not([type=radio]), textarea', body);
      if (first && step < 3) first.focus();
    }
    function collect(form) {
      var fd = new FormData(form);
      fd.forEach(function (v, k) { d[k] = k === 'gun' ? +v : String(v).trim(); });
    }
    render();
  }

  /* Teklif verme */
  function openBid(id) {
    var j = JOBS.filter(function (x) { return x.id === id; })[0];
    if (!j) return;
    if (j.yeni) { toast('Kendi ilanınıza teklif veremezsiniz.'); return; }
    show('<div class="m-pad"><h2 id="modalTitle">Teklif ver</h2><p class="m-lead">' + esc(j.baslik) + ' · Bütçe ' + tl(j.min) + ' – ' + tl(j.max) + '</p>' +
      '<form class="m-form" id="bidForm"><div class="form-two">' +
        '<label class="field"><span>Teklif tutarı (₺)</span><input name="tutar" type="number" inputmode="numeric" min="50" step="50" required value="' + j.min + '" /></label>' +
        '<label class="field"><span>Teslim süresi (gün)</span><input name="gun" type="number" inputmode="numeric" min="1" max="90" required value="' + j.gun + '" /></label></div>' +
        '<p class="net-line" id="bidNet"></p>' +
        '<label class="field"><span>İş verene mesajınız</span><textarea name="mesaj" rows="3" required minlength="20" placeholder="Bu işi nasıl yapacağınızı ve benzer işlerinizi kısaca anlatın."></textarea></label>' +
        '<p class="form-err" hidden>Tutar, süre ve en az 20 karakterlik bir mesaj gerekli.</p>' + demoNote +
        '<div class="m-actions"><button class="btn btn-ghost" type="button" data-close>Vazgeç</button><button class="btn btn-primary" type="submit">Teklifi gönder</button></div></form></div>', true);
    var form = $('#bidForm'), tutar = form.elements.tutar;
    function net() {
      var a = +tutar.value || 0;
      $('#bidNet').textContent = a >= 50 ? 'Komisyon ' + tl(commission(a)) + ' · Hesabınıza geçecek tutar ' + tl(a - commission(a)) : 'En düşük teklif tutarı 50 ₺';
    }
    tutar.addEventListener('input', net); net();
    form.onsubmit = function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { $('.form-err', form).hidden = false; return; }
      j.teklif++; renderJobs(); modal.close();
      toast('Teklifiniz gönderildi (demo).');
    };
  }

  /* Giriş / kayıt */
  function openAuth(mode) {
    var kayit = mode === 'kayit';
    show('<div class="m-pad"><h2 id="modalTitle">' + (kayit ? 'Freelancer hesabı aç' : 'Giriş yap') + '</h2>' +
      '<p class="m-lead">' + (kayit ? 'Kayıt ücretsiz. Kimlik doğrulamasından sonra ilk hizmetinizi yayınlayabilirsiniz.' : 'Siparişlerinizi ve mesajlarınızı görmek için giriş yapın.') + '</p>' +
      '<form class="m-form" id="authForm">' +
        (kayit ? '<label class="field"><span>Ad soyad</span><input name="ad" required autocomplete="name" /></label>' : '') +
        '<label class="field"><span>E-posta</span><input name="eposta" type="email" required autocomplete="email" /></label>' +
        '<label class="field"><span>Şifre</span><input name="sifre" type="password" required minlength="6" autocomplete="' + (kayit ? 'new-password' : 'current-password') + '" /></label>' +
        '<p class="form-err" hidden>Lütfen tüm alanları doldurun; şifre en az 6 karakter olmalı.</p>' + demoNote +
        '<button class="btn btn-primary btn-block" type="submit">' + (kayit ? 'Hesap oluştur' : 'Giriş yap') + '</button>' +
        '<button class="btn btn-text" type="button" id="authSwap">' + (kayit ? 'Zaten hesabım var, giriş yap' : 'Hesabım yok, ücretsiz kayıt ol') + '</button></form></div>', true);
    $('#authSwap').onclick = function () { openAuth(kayit ? 'giris' : 'kayit'); };
    $('#authForm').onsubmit = function (e) {
      e.preventDefault();
      if (!e.target.checkValidity()) { $('.form-err', e.target).hidden = false; return; }
      modal.close();
      toast('Demo: canlı sitede kullanıcı paneli açılır.');
    };
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]');
    if (!b) return;
    var what = b.dataset.open;
    if (what === 'ilan') openWizard(''); else openAuth(what);
  });

  /* ── DESTEK FORMU ────────────────────────────────────── */
  var support = $('#supportForm');
  support.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = support.checkValidity();
    $('.form-err', support).hidden = ok;
    $('.form-ok', support).hidden = !ok;
    if (ok) support.reset();
  });

  /* ── SAYAÇLAR + GİRİŞ ANİMASYONU ─────────────────────── */
  function setCount(el, v) {
    var dec = +(el.dataset.decimals || 0);
    el.textContent = (el.dataset.suffix === '%' ? '%' : '') + v.toLocaleString('tr-TR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  function runCount(el) {
    var end = +el.dataset.count, t0 = null;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(el, end); return; }
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1100, 1);
      setCount(el, end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick); else setCount(el, end);
    }
    requestAnimationFrame(tick);
  }

  renderServices();
  renderJobs();
  renderHow('isveren');
  renderCalc();

  $$('.why, .steps li, .job').forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        if (en.target.dataset.count) runCount(en.target); else en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    $$('.reveal, [data-count]').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
    $$('[data-count]').forEach(function (el) { setCount(el, +el.dataset.count); });
  }
})();
