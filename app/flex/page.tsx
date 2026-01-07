"use client";

import { useState } from "react";
import Link from "next/link";

// TypeScript Tipleri
type FlexDirection = "row" | "column" | "row-reverse" | "column-reverse";
type JustifyContent =
  | "flex-start"
  | "center"
  | "flex-end"
  | "space-between"
  | "space-around";
type AlignItems = "flex-start" | "center" | "flex-end" | "stretch";

export default function FlexGame() {
  const [direction, setDirection] = useState<FlexDirection>("row");
  const [justify, setJustify] = useState<JustifyContent>("flex-start");
  const [align, setAlign] = useState<AlignItems>("flex-start");
  const [gap, setGap] = useState<string>("10px");

  const [currentTask, setCurrentTask] = useState(0);

  const tasks = [
    {
      id: 1,
      text: "1. Görev: Kutuları yatayda ORTAYA hizala.",
      // Ek bilgi: Hizalama her zaman ana eksene (main-axis) göre yapılır.
      check: () => direction === "row" && justify === "center",
      hint: "İpucu: 'justify-content' özelliğini 'center' (ortala) yap.",
    },
    {
      id: 2,
      text: "2. Görev: Kutuları dikey olarak ALT ALTA diz.",
      // Ek bilgi: Flexbox varsayılan olarak satırdır (row). Bunu değiştirmelisin.
      check: () => direction === "column",
      hint: "İpucu: 'flex-direction' özelliğini 'column' (sütun) olarak değiştir.",
    },
    {
      id: 3,
      text: "3. Görev: Kutuları en SONA it ve aralarını aç (Gap > 20px).",
      // Ek bilgi: Gap, kutuların dışına değil, sadece birbirleri arasına boşluk verir.
      check: () => justify === "flex-end" && parseInt(gap) >= 20,
      hint: "İpucu: 'justify-content: flex-end' (sona yasla) ve 'gap' ayarını yükselt.",
    },
  ];

  const isTaskComplete = tasks[currentTask]?.check() ?? false;

  const handleNextTask = () => {
    if (currentTask < tasks.length - 1) {
      setCurrentTask((prev) => prev + 1);
      // Resetleme (İsteğe bağlı, öğrenci sıfırdan başlasın diye)
      setDirection("row");
      setJustify("flex-start");
      setAlign("flex-start");
      setGap("10px");
    } else {
      alert("Tebrikler! Tüm Flexbox görevlerini bitirdin! 🎉");
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 min-h-screen grid grid-cols-1 lg:grid-cols-3 gap-8 font-sans">
      
      {/* SOL PANEL: KONTROLLER */}
      <div className="bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-700 flex flex-col gap-6 h-fit">
        <Link
          href="/"
          className="text-slate-300 font-bold hover:text-indigo-400 transition-colors"
        >
          ← Ana Menü
        </Link>

        <div>
          <h2 className="text-2xl font-bold text-slate-100">Flexbox Paneli</h2>
          <p className="text-sm text-slate-400 mt-1">
            Kutuların nasıl davrandığını görmek için aşağıdaki ayarları değiştir.
          </p>
        </div>

        {/* --- KONTROL 1: DIRECTION --- */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-indigo-300">
            flex-direction (Sıralama Yönü)
          </label>
          <p className="text-xs text-slate-400 mb-1">
            * Kutuların dizileceği ana ekseni (yatay mı dikey mi?) belirler.
          </p>
          <select
            className="p-3 bg-slate-700 border border-slate-600 text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={direction}
            onChange={(e) => setDirection(e.target.value as FlexDirection)}
          >
            <option value="row">row (Yan yana - Varsayılan)</option>
            <option value="column">column (Alt alta - Dikey)</option>
            <option value="row-reverse">row-reverse (Ters yan yana - Sağdan sola)</option>
            <option value="column-reverse">column-reverse (Ters alt alta - Aşağıdan yukarı)</option>
          </select>
        </div>

        {/* --- KONTROL 2: JUSTIFY --- */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-indigo-300">
            justify-content (Ana Eksen Hizalama)
          </label>
          <p className="text-xs text-slate-400 mb-1">
            * Kutuların dizildiği yöndeki (yatay veya dikey) boşlukları ayarlar.
          </p>
          <select
            className="p-3 bg-slate-700 border border-slate-600 text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={justify}
            onChange={(e) => setJustify(e.target.value as JustifyContent)}
          >
            <option value="flex-start">flex-start (Başlangıca yasla - Sola/Üste)</option>
            <option value="center">center (Ortala)</option>
            <option value="flex-end">flex-end (Sona yasla - Sağa/Alta)</option>
            <option value="space-between">space-between (Uçlara yasla, araları aç)</option>
            <option value="space-around">space-around (Çevrelerine eşit boşluk ver)</option>
          </select>
        </div>

        {/* --- KONTROL 3: ALIGN --- */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-indigo-300">
            align-items (Çapraz Eksen Hizalama)
          </label>
          <p className="text-xs text-slate-400 mb-1">
            * Ana eksene dik olan diğer eksende hizalar. (Örn: Yan yana diziliş ise dikey hizalama).
          </p>
          <select
            className="p-3 bg-slate-700 border border-slate-600 text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={align}
            onChange={(e) => setAlign(e.target.value as AlignItems)}
          >
            <option value="flex-start">flex-start (Üst sınıra yasla)</option>
            <option value="center">center (Dikeyde ortala)</option>
            <option value="flex-end">flex-end (Alt sınıra yasla)</option>
            <option value="stretch">stretch (Uzat/Kapla - Yükseklik yoksa çalışır)</option>
          </select>
        </div>

        {/* --- KONTROL 4: GAP --- */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-indigo-300 flex justify-between">
            <span>gap (Boşluk)</span>
            <span className="text-white">{gap}</span>
          </label>
          <p className="text-xs text-slate-400 mb-1">
            * Kutuların birbirine yapışmasını engeller. Dış kenarlara etki etmez.
          </p>
          <input
            type="range"
            min="0"
            max="50"
            className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            value={parseInt(gap)}
            onChange={(e) => setGap(`${e.target.value}px`)}
          />
        </div>
      </div>

      {/* SAĞ PANEL: OYUN ALANI */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {/* Görev Kartı */}
        <div
          className={`p-6 rounded-xl border-2 transition-all duration-300 ${
            isTaskComplete
              ? "bg-green-900/30 border-green-400 animate-pop"
              : "bg-slate-800 border-slate-700"
          }`}
        >
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-slate-100">
                Görev #{currentTask + 1}
              </h3>
              <p className="text-slate-200 mt-1">{tasks[currentTask].text}</p>
              
              {!isTaskComplete && (
                <p className="text-sm text-amber-400 mt-2 font-medium bg-amber-900/20 p-2 rounded border border-amber-900/50 inline-block">
                  💡 {tasks[currentTask].hint}
                </p>
              )}
            </div>
            {isTaskComplete && <span className="text-4xl">🎉</span>}
          </div>

          {isTaskComplete && currentTask < tasks.length - 1 && (
            <div className="mt-4">
               <p className="text-green-400 font-bold mb-2">Harika gidiyorsun! Doğru hizalamayı buldun.</p>
               <button
                onClick={handleNextTask}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition-colors shadow-lg shadow-green-900/20"
              >
                Sonraki Görev →
              </button>
            </div>
          )}
        </div>

        {/* Görsel Simülasyon Alanı */}
        <div
          className="bg-indigo-900/20 border-4 border-dashed border-indigo-600/50 rounded-2xl min-h-[400px] p-4 transition-all duration-500 relative"
          style={{
            display: "flex",
            flexDirection: direction,
            justifyContent: justify,
            alignItems: align,
            gap: gap,
          }}
        >
           {/* Arkaplan Izgarası (Opsiyonel Görsel Zenginlik) */}
           <div className="absolute inset-0 pointer-events-none opacity-5" 
                style={{backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px'}}>
           </div>

          <div className="w-20 h-20 bg-red-500 text-white flex items-center justify-center text-2xl font-bold rounded-xl shadow-lg border-2 border-red-400/50 transition-all duration-300 hover:scale-110 z-10">
            1
          </div>
          <div className="w-20 h-20 bg-amber-500 text-white flex items-center justify-center text-2xl font-bold rounded-xl shadow-lg border-2 border-amber-400/50 transition-all duration-300 hover:scale-110 z-10">
            2
          </div>
          <div className="w-20 h-20 bg-blue-500 text-white flex items-center justify-center text-2xl font-bold rounded-xl shadow-lg border-2 border-blue-400/50 transition-all duration-300 hover:scale-110 z-10">
            3
          </div>
        </div>

        <div className="text-center text-slate-500 text-sm bg-slate-800/50 p-3 rounded-lg border border-slate-700">
          <span className="font-bold text-indigo-400">Bilgi:</span> Mor çizgili alan senin 
          <code className="mx-1 bg-slate-700 px-1 rounded text-slate-200">container</code> (kapsayıcı) alanın. 
          Kutular ise <code className="mx-1 bg-slate-700 px-1 rounded text-slate-200">flex-item</code> (öğe) olarak adlandırılır.
        </div>
      </div>
    </div>
  );
}