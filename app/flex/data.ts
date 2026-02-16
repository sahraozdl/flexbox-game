export interface FlexState {
  // Container Props
  flexDirection: string;
  justifyContent: string; // Main Axis Alignment
  alignItems: string; // Cross Axis Alignment
  flexWrap: string;
  alignContent: string; // Multi-line Alignment
  gap: string;

  // Item Props (Her item için ayrı kontrol gerekebilir ama basitleştirmek için genel veya seçili item mantığı)
  // Bu örnekte item bazlı özelleştirmeyi görevlere göre dinamik yapacağız
  item1AlignSelf: string;
  item2Grow: string;
  item3Order: string;
}

export interface Task {
  id: number;
  text: string;
  desc: string;
  check: (state: FlexState) => boolean;
  hint: string;
  allowedControls: string[]; // Hangi kontrollerin açık olacağı
  itemCount: number; // Kaç kutu render edilecek
  itemLabels?: string[];
}

export const flexTasks: Task[] = [
  // --- LEVEL 1: AXIS BASICS ---
  {
    id: 1,
    text: "1. Görev: Ana Eksen ve Hizalama",
    desc: "Kutular varsayılan olarak soldan sağa (row) dizilir. Onları yatay eksende (Main Axis) ORTALA.",
    check: (s) => s.justifyContent === "center" && s.flexDirection === "row",
    hint: "'justify-content' özelliğini 'center' yap.",
    allowedControls: ["container-main"],
    itemCount: 3,
    itemLabels: ["1", "2", "3"],
  },
  {
    id: 2,
    text: "2. Görev: Dikey Dizilim",
    desc: "Flexbox sadece yan yana değildir. Yönü değiştirerek kutuları yukarıdan aşağıya (column) diz.",
    check: (s) => s.flexDirection === "column",
    hint: "'flex-direction' özelliğini 'column' yap.",
    allowedControls: ["container-direction"],
    itemCount: 3,
  },
  {
    id: 3,
    text: "3. Görev: Tersten Sıralama",
    desc: "Kutuları sağ kenara, tersten sıralı şekilde (3, 2, 1) yaslamanı istiyorum.",
    check: (s) => s.flexDirection === "row-reverse",
    hint: "'row-reverse' seçeneğini dene. Bu hem sıralamayı ters çevirir hem de başlangıç noktasını sağa alır.",
    allowedControls: ["container-direction"],
    itemCount: 3,
  },

  // --- LEVEL 2: CROSS AXIS (ALIGN ITEMS) ---
  {
    id: 4,
    text: "4. Görev: Dikeyde Ortalama (Cross Axis)",
    desc: "Kutular yatayda dizili (row). Onları dikey eksende (Cross Axis) tam ortaya getir.",
    check: (s) => s.alignItems === "center",
    hint: "'align-items' her zaman cross axis’i kontrol eder. Cross axis ise flex-direction’a göre değişir.",
    allowedControls: ["container-cross"],
    itemCount: 3,
  },
  {
    id: 5,
    text: "5. Görev: Tam Merkezleme (Dead Center)",
    desc: "Mülakatların vazgeçilmezi: Bir div'i hem yatayda hem dikeyde tam ortala.",
    check: (s) => s.justifyContent === "center" && s.alignItems === "center",
    hint: "Hem 'justify-content' hem de 'align-items' center olmalı.",
    allowedControls: ["container-main", "container-cross"],
    itemCount: 1,
    itemLabels: ["🎯"],
  },

  // --- LEVEL 3: SPACE DISTRIBUTION ---
  {
    id: 6,
    text: "6. Görev: Eşit Dağılım (Space Between)",
    desc: "İlk kutu en başa, son kutu en sona yapışsın. Aralarındaki boşluklar eşit olsun.",
    check: (s) => s.justifyContent === "space-between",
    hint: "'justify-content: space-between' kullan.",
    allowedControls: ["container-main"],
    itemCount: 3,
  },
  {
    id: 7,
    text: "7. Görev: Çevresel Boşluk (Space Around)",
    desc: "Kutuların etrafında eşit boşluk olsun (Kenarlardaki boşluk, aradakilerin yarısı kadar olur).",
    check: (s) => s.justifyContent === "space-around",
    hint: "'space-around' seçeneğini dene.",
    allowedControls: ["container-main"],
    itemCount: 3,
  },

  // --- LEVEL 4: WRAPPING & MULTI-LINE ---
  {
    id: 8,
    text: "8. Görev: Sığmayanları Aşağı At (Wrap)",
    desc: "Ekranda çok fazla kutu var ve sıkışıyorlar. Onların alt satıra geçmesine izin ver.",
    check: (s) => s.flexWrap === "wrap",
    hint: "'flex-wrap' özelliğini 'wrap' yap. (Satır geçişini denemek için gap'i artır.)",
    allowedControls: ["container-wrap"],
    itemCount: 7, // Sığmayacak kadar çok
  },
  {
    id: 9,
    text: "9. Görev: Çoklu Satır Hizalama (Align Content)",
    desc: "Wrap (kaydırma) açıldı ve satırlar oluştu. Bu satır paketini dikeyde ortala. (Dikkat: align-items değil!)",
    check: (s) => s.flexWrap === "wrap" && s.alignContent === "center",
    hint: "Önce 'flex-wrap: wrap' yap, sonra 'align-content: center' kullan. align-content sadece wrap varsa çalışır.",
    allowedControls: ["container-wrap", "container-content"],
    itemCount: 8,
  },

  // --- LEVEL 5: ITEM PROPERTIES ---
  {
    id: 10,
    text: "10. Görev: Bireysel Hizalama (Align Self)",
    desc: "Tüm kutular üstte kalsın ama sadece 1. Kutu (Pembe) en alta insin.",
    check: (s) => s.item1AlignSelf === "flex-end",
    hint: "1. Kutu ayarlarından 'align-self: flex-end' seç.",
    allowedControls: ["item-1-self"],
    itemCount: 3,
  },
  {
    id: 11,
    text: "11. Görev: Esnek Büyüme (Flex Grow)",
    desc: "2. Kutu (Turuncu), kalan tüm boşluğu dolduracak şekilde büyüsün.",
    check: (s) => s.item2Grow === "1",
    hint: "2. Kutu için 'flex-grow: 1' yap.",
    allowedControls: ["item-2-grow"],
    itemCount: 3,
  },
  {
    id: 12,
    text: "12. Görev: Sıralama (Order)",
    desc: "HTML yapısını bozmadan, En sondaki 3. Kutuyu (Yeşil) görsel olarak en başa al.",
    check: (s) => s.item3Order === "-1",
    hint: "3. Kutu için 'order: -1' ver. Varsayılan order 0'dır.",
    allowedControls: ["item-3-order"],
    itemCount: 3,
  },
];
