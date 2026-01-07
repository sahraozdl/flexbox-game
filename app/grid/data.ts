export interface GridState {
  gridCols: string;
  gridRows: string;
  gap: string;
  box1Span: string;
  box1Row: string;
  box1Col: string;
  box2Col: string;
  box2Row: string;
  box3Col: string;
  box3Row: string;
  innerGridCols: string;
  innerTextRows: string;
}

export interface Task {
  id: number;
  text: string;
  desc: string;
  check: (state: GridState) => boolean;
  hint: string;
  allowedControls: string[];
  boxLabels: string[];
}

export const tasks: Task[] = [
  // --- TEMEL DÜZENLER ---
  {
    id: 1,
    text: "1. Görev: Mobil Öncelikli (Mobile First)",
    desc: "Site şu an masaüstü modunda (3 sütun) açıldı. Mobil cihazlar için bunu tek sütuna düşür.",
    check: (s: GridState) => s.gridCols === "1fr",
    hint: "template-columns ayarını '1fr' yap.",
    allowedControls: ["container"],
    boxLabels: ["Giriş", "Hakkımızda", "İletişim"]
  },
  {
    id: 2,
    text: "2. Görev: İkili Düzen (Split Layout)",
    desc: "Sayfayı tam ortadan ikiye böl. Sol tarafta ürün görseli, sağ tarafta detaylar olacak.",
    check: (s: GridState) => s.gridCols === "1fr 1fr",
    hint: "template-columns ayarını '1fr 1fr' yap.",
    allowedControls: ["container"],
    boxLabels: ["Ürün Görseli", "Ürün Detayı", "Benzerleri"]
  },
  {
    id: 3,
    text: "3. Görev: Blog Düzeni (Sidebar + İçerik)",
    desc: "Sol taraf dar (1 birim), sağ taraf geniş (3 birim) olsun. Klasik blog yapısı.",
    check: (s: GridState) => s.gridCols === "1fr 3fr",
    hint: "1'e 3 oranını kullan (1fr 3fr).",
    allowedControls: ["container"],
    boxLabels: ["Menü", "Makale", "Yorumlar"]
  },
  {
    id: 4,
    text: "4. Görev: Sabit Sidebar",
    desc: "Sol menü her zaman 200px genişliğinde kalsın, kalan alan esnek olsun.",
    check: (s: GridState) => s.gridCols === "200px 1fr",
    hint: "'200px 1fr' seçeneğini bul.",
    allowedControls: ["container"],
    boxLabels: ["Sabit Menü", "Akışkan İçerik", "Footer"]
  },
  {
    id: 5,
    text: "5. Görev: Ürün Galerisi (3'lü Grid)",
    desc: "E-ticaret listeleme sayfası. Ürünleri yan yana 3 eşit kutuda göster.",
    check: (s: GridState) => s.gridCols === "1fr 1fr 1fr",
    hint: "3 tane 1fr kullan.",
    allowedControls: ["container"],
    boxLabels: ["Laptop", "Telefon", "Tablet"]
  },
  
  // --- SPANNING (YAYILMA) ---
  {
    id: 6,
    text: "6. Görev: Header (Başlık) Yerleşimi",
    desc: "3 sütunlu yapıda, 'Site Başlığı' (Kutu 1) en üstte boydan boya uzanmalı.",
    check: (s: GridState) => s.gridCols === "1fr 1fr 1fr" && s.box1Span === "1 / -1",
    hint: "1. Kutu ayarlarından 'Tüm satırı kapla (1 / -1)' seç.",
    allowedControls: ["container", "box1"],
    boxLabels: ["Site Başlığı", "İçerik A", "İçerik B"]
  },
  {
    id: 7,
    text: "7. Görev: Haber Manşeti (Featured Item)",
    desc: "Haber sitesi yapıyoruz. İlk haberi (Kutu 1) 2 birim genişlet, diğerleri yanında kalsın.",
    check: (s: GridState) => s.box1Span === "span 2",
    hint: "1. Kutu için 'span 2' (2 birim kapla) seç.",
    allowedControls: ["container", "box1"],
    boxLabels: ["Manşet Haber", "Son Dakika", "Spor"]
  },
  {
    id: 8,
    text: "8. Görev: Dikey Banner (Row Span)",
    desc: "Kutu 2 (Reklam) sağ tarafta dikey olarak 2 satır boyunca uzansın.",
    check: (s: GridState) => s.box2Row === "span 2",
    hint: "2. Kutu satır ayarını 'span 2' yap.",
    allowedControls: ["container", "box1", "box2"],
    boxLabels: ["İçerik 1", "Dikey Reklam", "İçerik 2"]
  },
  
  // --- KONUMLANDIRMA & OVERLAY ---
  {
    id: 9,
    text: "9. Görev: Sıralama Değiştirme (Reordering)",
    desc: "HTML sırasını bozmadan, 'Önemli Duyuru'yu (Kutu 3) en başa, 1. satır 1. sütuna al.",
    check: (s: GridState) => s.box3Col === "1" && s.box3Row === "1",
    hint: "3. Kutu sütun ve satırını 1 yap.",
    allowedControls: ["container", "box3"],
    boxLabels: ["Normal Yazı", "Normal Yazı", "Önemli Duyuru"]
  },
  {
    id: 10,
    text: "10. Görev: Overlay (Resim Üstü Yazı)",
    desc: "Kutu 2'yi (Yazı), Kutu 1'in (Resim) tam üzerine bindir.",
    check: (s: GridState) => s.box1Col === "1" && s.box1Row === "1" && s.box2Col === "1" && s.box2Row === "1", 
    // Not: Kullanıcının Box1 ve Box2'yi aynı yere koyması lazım. Varsayılan Box1 1/1 ise sadece Box2'yi taşısın.
    hint: "Kutu 2'nin satır ve sütununu 1 yaparak Kutu 1 ile çakıştır.",
    allowedControls: ["container", "box1", "box2"],
    boxLabels: ["Arkaplan Resmi", "Üst Yazı", "Buton"]
  },

  // --- KOMPLE LAYOUTLAR ---
  {
    id: 11,
    text: "11. Görev: Sticky Footer",
    desc: "Sayfanın en altına Footer (Kutu 3) yerleştir ve boydan boya uzat.",
    check: (s: GridState) => s.box3Col === "1 / -1",
    hint: "3. Kutu sütun ayarını '1 / -1' yap.",
    allowedControls: ["container", "box3"],
    boxLabels: ["Header", "Content", "Footer"]
  },
  {
    id: 12,
    text: "12. Görev: Holy Grail (Header & Sidebar)",
    desc: "Adım 1: Header'ı (Kutu 1) en üste yay. Sidebar (Kutu 2) solda kalsın.",
    check: (s: GridState) => s.box1Span === "1 / -1",
    hint: "Grid 3 sütunlu olsun (1fr 1fr 1fr). Kutu 1 tam genişlik.",
    allowedControls: ["container", "box1"],
    boxLabels: ["Header", "Sidebar", "Main Content"]
  },
  {
    id: 13,
    text: "13. Görev: Holy Grail (Final)",
    desc: "Adım 2: 'Main Content' (Kutu 3) geri kalan 2 birimlik alanı kaplasın.",
    check: (s: GridState) => s.box1Span === "1 / -1" && s.box3Col === "span 2",
    hint: "Kutu 3: 'span 2' seç.",
    allowedControls: ["container", "box1", "box3"],
    boxLabels: ["Header", "Sidebar", "Main Content"]
  },

  // --- NESTED GRID (İÇ İÇE) ---
  {
    id: 14,
    text: "14. Görev: Profil Kartı (Nested Grid Basics)",
    desc: "Bu bir Kart. Sol taraf (Kutu 1: Resim) dikeyde 2 satır kaplasın. Sağda İsim ve Meslek alt alta kalsın.",
    check: (s: GridState) => s.gridCols === "1fr 3fr" && s.box1Row === "span 2",
    hint: "Container: 1fr 3fr. Kutu 1: Row span 2.",
    allowedControls: ["container", "box1"],
    boxLabels: ["Avatar", "Ad Soyad", "Unvan"]
  },
  {
    id: 15,
    text: "15. Görev: Özellik Listesi (Advanced Nested)",
    desc: "İç içe Grid yapısı. 2 Ana sütun olsun. Her kartın içinde: İkon (Solda, 1/4), Metinler (Sağda).",
    check: (s: GridState) => s.gridCols === "1fr 1fr" && s.innerGridCols === "1fr 3fr",
    hint: "Container: '1fr 1fr'. Kart İçi Sütun: '1fr 3fr'.",
    allowedControls: ["container", "innerLayout"],
    boxLabels: ["Kart 1", "Kart 2", "Kart 3"] // Render logic GameArea'da
  },
  {
    id: 16,
    text: "16. Görev: Özellik Listesi (Dikey Hizalama)",
    desc: "Aynı kart yapısında Başlık (Üst) daha az, Açıklama (Alt) daha çok yer kaplasın.",
    check: (s: GridState) => s.gridCols === "1fr 1fr" && s.innerTextRows === "1fr 2fr",
    hint: "Metin Satırları: '1fr 2fr'.",
    allowedControls: ["container", "innerLayout"],
    boxLabels: ["Kart 1", "Kart 2", "Kart 3"]
  },

  // --- İLERİ SEVİYE FONKSİYONLAR ---
  {
    id: 17,
    text: "17. Görev: MinMax (Responsive)",
    desc: "Sütunlar en az 200px olsun ama yer varsa büyüsünler (esnek yapı).",
    check: (s: GridState) => s.gridCols === "repeat(auto-fill, minmax(200px, 1fr))",
    hint: "Seçeneklerden 'minmax(200px, 1fr)' bul.",
    allowedControls: ["container"],
    boxLabels: ["Kutu 1", "Kutu 2", "Kutu 3"]
  },
  {
    id: 18,
    text: "18. Görev: Gap (Boşluk) Yönetimi",
    desc: "Masonry tasarımı için kutular arasındaki boşlukları tamamen kaldır.",
    check: (s: GridState) => s.gap === "0px",
    hint: "Gap değerini 0px yap.",
    allowedControls: ["container"],
    boxLabels: ["Foto 1", "Foto 2", "Foto 3"]
  },
  {
    id: 19,
    text: "19. Görev: Dashboard (Karmaşık)",
    desc: "Üstte Header. Solda ince Sidebar (200px). Ortada geniş İçerik.",
    check: (s: GridState) => s.gridCols === "200px 1fr" && s.box1Span === "1 / -1",
    hint: "Önce '200px 1fr' yap, sonra Kutu 1'i (Header) tüm satıra yay.",
    allowedControls: ["container", "box1"],
    boxLabels: ["Header", "Sidebar", "Dashboard"]
  },
  {
    id: 20,
    text: "20. Görev: Grid Master (Serbest)",
    desc: "4 Sütunlu bir yapı kur. Kutu 1 (Büyük) 2x2'lik bir kare olsun (Hem sağa hem aşağı 2 birim).",
    check: (s: GridState) => s.gridCols === "repeat(4, 1fr)" && s.box1Span === "span 2" && s.box1Row === "span 2",
    hint: "4 Sütun seç. Kutu 1 için: Col span 2, Row span 2.",
    allowedControls: ["container", "box1"],
    boxLabels: ["Büyük Kare", "Kutu 2", "Kutu 3"]
  }
];