import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-8 p-4 text-center">
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-100">
          CSS Flexbox ve Grid <br />
          <span className="text-indigo-400">Öğrenme Oyunu</span>
        </h1>

        <p className="max-w-2xl text-lg text-slate-300 mx-auto">
          Kod yazmadan CSS özelliklerini butonlarla değiştir. Kutuların nasıl
          hareket ettiğini gör ve görevleri tamamla! 🚀
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        <Link
          href="/flex"
          className="px-8 py-6 bg-indigo-600 text-white rounded-2xl text-xl font-bold shadow-lg shadow-indigo-200 hover:scale-105 hover:bg-indigo-700 transition-all duration-200"
        >
          Flexbox Oyunu 🕹️
        </Link>

        <Link
          href="/grid"
          className="px-8 py-6 bg-pink-600 text-white rounded-2xl text-xl font-bold shadow-lg shadow-pink-200 hover:scale-105 hover:bg-pink-700 transition-all duration-200"
        >
          Grid Oyunu 🧩
        </Link>
      </div>
    </main>
  );
}

