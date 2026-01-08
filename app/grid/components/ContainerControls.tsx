"use client";
import React from "react";
import { GridState } from "../data";
import GridTemplateSelect from "./GridTemplateSelect";

interface ContainerControlsProps {
  state: GridState;
  updateState: (key: string, value: string | boolean) => void;
  taskIndex: number;
  selectClass: string;
  labelClass: string;
  descClass: string;
}

export function ContainerControls({
  state,
  updateState,
  taskIndex,
  selectClass,
  labelClass,
  descClass,
}: ContainerControlsProps) {
  const toggleBtnClass = (isActive: boolean) =>
    `flex-1 py-1.5 text-sm font-bold rounded transition-colors ${
      isActive
        ? "bg-blue-600 text-white shadow-md"
        : "bg-slate-800 text-slate-400 hover:bg-slate-700"
    }`;

  return (
    <div className="space-y-4 animate-fade-in bg-slate-800/30 p-3 rounded-lg border border-slate-700/50">
      <div className="flex justify-between items-center">
        <h3 className="text-xs font-black text-blue-400 uppercase tracking-widest flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>{" "}
          Container
        </h3>
      </div>

      {/* General Info Note */}
      <div className="text-xs text-amber-400 bg-amber-900/20 p-2 rounded border border-amber-900/50">
        <span className="font-bold">Bilgi:</span> Eğer grid&apos;inizde
        tanımladığınız sütun veya satır sayısından fazla öğe varsa, grid
        otomatik olarak yeni satırlar veya sütunlar (implicit rows/columns)
        oluşturur ve kalan öğeleri bu alanlara yerleştirir.
      </div>

      {/* MOD SWITCHER */}
      <div className="flex bg-slate-900/50 p-1 rounded-lg border border-slate-700/50">
        <button
          onClick={() => updateState("isShorthandMode", false)}
          className={toggleBtnClass(!state.isShorthandMode)}
        >
          Ayrı Ayrı
        </button>
        <button
          onClick={() => updateState("isShorthandMode", true)}
          className={toggleBtnClass(state.isShorthandMode)}
        >
          Kısayol (Template)
        </button>
      </div>

      {/* --- AYRI AYRI MODU --- */}
      {!state.isShorthandMode ? (
        <div className="space-y-3 animate-fade-in">
          {/* COLUMNS */}
          <div>
            <label className={labelClass}>grid-template-columns</label>
            <select
              className={selectClass}
              value={state.gridCols}
              onChange={(e) => updateState("gridCols", e.target.value)}
            >
              <option value="" disabled>
                Seçiniz...
              </option>
              <optgroup label="Temel">
                <option value="1fr">1fr (Tek Sütun)</option>
                <option value="1fr 1fr">1fr 1fr (2 Eşit)</option>
                <option value="1fr 1fr 1fr">1fr 1fr 1fr (3 Eşit)</option>
                {taskIndex === 12 && (
                  <option value="1fr 1fr 1fr 1fr 1fr">
                    1fr 1fr 1fr 1fr 1fr (5 Eşit Sütun - Her biri %20 genişlikte)
                  </option>
                )}
              </optgroup>
              <optgroup label="Repeat Fonksiyonu">
                <option value="repeat(3, 1fr)">repeat(3, 1fr)</option>
                <option value="repeat(4, 1fr)">repeat(4, 1fr)</option>
                {taskIndex === 12 && (
                  <option value="repeat(5, 1fr)">
                    repeat(5, 1fr) (5 Eşit Sütun - Her biri %20 genişlikte)
                  </option>
                )}
                <option value="repeat(12, 1fr)">
                  repeat(12, 1fr) (Bootstrap style)
                </option>
              </optgroup>
              <optgroup label="Karışık Birimler">
                <option value="200px 1fr">200px 1fr (Sabit Sol)</option>
                <option value="1fr 200px">1fr 200px (Sabit Sağ)</option>
                <option value="100px 1fr 100px">100px 1fr 100px</option>
                <option value="1fr 3fr">1fr 3fr (Orantılı)</option>
              </optgroup>
              <optgroup label="Gelişmiş (Responsive)">
                <option value="repeat(auto-fill, minmax(100px, 1fr))">
                  minmax(100px, 1fr) auto-fill
                </option>
                <option value="repeat(auto-fill, minmax(200px, 1fr))">
                  minmax(200px, 1fr) auto-fill
                </option>
                <option value="repeat(auto-fit, minmax(200px, 1fr))">
                  minmax(200px, 1fr) auto-fit
                </option>
              </optgroup>
              <optgroup label="İçerik Odaklı">
                <option value="min-content 1fr">min-content 1fr</option>
                <option value="max-content 1fr">max-content 1fr</option>
              </optgroup>
            </select>
            <p className={descClass}>
              <span className="text-blue-400 font-bold">
                grid-template-columns:
              </span>{" "}
              Grid container&apos;ın sütun yapısını tanımlar. Kaç sütun
              olacağını ve her sütunun genişliğini belirler. Örneğin:{" "}
              <span className="font-mono text-slate-400">1fr 1fr 1fr</span> üç
              eşit sütun,
              <span className="font-mono text-slate-400"> 200px 1fr</span> sabit
              sol menü + esnek içerik alanı oluşturur.
            </p>
            {(state.gridCols?.includes("auto-fill") ||
              state.gridCols?.includes("auto-fit")) && (
              <div className="text-xs text-cyan-400 bg-cyan-900/20 p-2 rounded border border-cyan-900/50 mt-2">
                <span className="font-bold">
                  💡 İpucu - auto-fill vs auto-fit:
                </span>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-cyan-300">
                  <li>
                    <span className="font-mono">auto-fill</span>: Boş sütunlar
                    oluşturur (içerik yoksa bile yer kaplar)
                  </li>
                  <li>
                    <span className="font-mono">auto-fit</span>: Sadece içerik
                    olan sütunları oluşturur (boş sütunlar daralır/kapanır)
                  </li>
                </ul>
                <p className="mt-1 text-cyan-200/80">
                  Örnek: 3 öğe varsa,{" "}
                  <span className="font-mono">auto-fill</span> 6 sütun oluşturup
                  3&apos;ünü doldururken,{" "}
                  <span className="font-mono">auto-fit</span> sadece 3 sütun
                  oluşturur.
                </p>
              </div>
            )}
          </div>

          {/* ROWS */}
          <div>
            <label className={labelClass}>grid-template-rows</label>
            <select
              className={selectClass}
              value={state.gridRows}
              onChange={(e) => updateState("gridRows", e.target.value)}
            >
              <option value="" disabled>
                Seçiniz...
              </option>
              <option value="auto">auto (Varsayılan - İçeriğe göre)</option>
              <optgroup label="Sabit ve Orantılı">
                <option value="1fr 1fr">1fr 1fr (Eşit Yükseklik)</option>
                <option value="200px 1fr">200px 1fr (Header + Body)</option>
                <option value="100px auto 100px">
                  100px auto 100px (Header/Body/Footer)
                </option>
              </optgroup>
              <optgroup label="Repeat">
                <option value="repeat(4, 100px)">repeat(4, 100px)</option>
                <option value="repeat(3, 1fr)">repeat(3, 1fr)</option>
              </optgroup>
              <optgroup label="Gelişmiş">
                <option value="min-content max-content">
                  min-content max-content
                </option>
              </optgroup>
            </select>
            <p className={descClass}>
              <span className="text-blue-400 font-bold">
                grid-template-rows:
              </span>{" "}
              Grid container&apos;ın satır yapısını tanımlar. Kaç satır
              olacağını ve her satırın yüksekliğini belirler.{" "}
              <span className="font-mono text-slate-400">auto</span> varsayılan
              değerdir ve içeriğe göre otomatik ayarlanır. Örneğin:{" "}
              <span className="font-mono text-slate-400">100px auto 100px</span>{" "}
              header, body ve footer için sabit yükseklikler oluşturur.
            </p>
          </div>
        </div>
      ) : (
        /* --- KISAYOL (SHORTHAND) MODU --- */
        <GridTemplateSelect
          value={state.gridTemplate}
          onChange={(value) => updateState("gridTemplate", value)}
          taskIndex={taskIndex}
          selectClass={selectClass}
          labelClass={labelClass}
          descClass={descClass}
        />
      )}

      {/* Gap */}
      <div className="pt-2 border-t border-slate-700/50">
        <label className={labelClass}>gap: {state.gap}</label>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              className="w-full accent-blue-500 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer"
              value={parseInt(state.gap)}
              onChange={(e) => updateState("gap", `${e.target.value}px`)}
            />
            <span className="text-sm font-mono text-slate-300 w-8">
              {state.gap}
            </span>
          </div>
          <p className="text-xs text-slate-500">
            <span className="text-blue-400">*</span> Bu özellik parent
            (kapsayıcı) elemente verilir ve sadece çocuklar (child items)
            arasındaki boşluğu ayarlar.
          </p>
        </div>
      </div>
    </div>
  );
}
