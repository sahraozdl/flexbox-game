"use client";
import React from "react";
import { GridState } from "../data";

interface NestedGridControlsProps {
  state: GridState;
  updateState: (key: string, value: string | boolean) => void;
  taskIndex: number;
  selectClass: string;
  labelClass: string;
  descClass: string;
}

export function NestedGridControls({
  state,
  updateState,
  taskIndex,
  selectClass,
  labelClass,
  descClass,
}: NestedGridControlsProps) {
  const isProductGallery = taskIndex === 15;

  return (
    <div
      className={`space-y-4 animate-fade-in p-3 rounded-lg border mt-4 ${
        isProductGallery
          ? "bg-blue-900/20 border-blue-700/50"
          : "bg-purple-900/20 border-purple-700/50"
      }`}
    >
      <h3
        className={`text-xs font-black uppercase tracking-widest flex items-center gap-2 ${
          isProductGallery ? "text-blue-400" : "text-purple-400"
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isProductGallery ? "bg-blue-500" : "bg-purple-500"
          }`}
        ></span>{" "}
        İç İçe Grid (Nested Grid)
      </h3>
      <p
        className={`text-xs mb-3 ${
          isProductGallery ? "text-blue-300" : "text-purple-300"
        }`}
      >
        {isProductGallery
          ? "Her ürün kartının içindeki grid yapısını kontrol eder. Görsel, ürün adı ve fiyatın yerleşimini ayarlar."
          : "Her kartın içindeki grid yapısını kontrol eder. İkon ve metinlerin yerleşimini ayarlar."}
      </p>

      {/* Kart İçi Sütunlar */}
      <div>
        <label className={labelClass}>
          {isProductGallery ? "Ürün Kartı Sütunları" : "Kart İçi Sütunlar"}{" "}
          (grid-template-columns)
        </label>
        <select
          className={selectClass}
          value={state.innerGridCols}
          onChange={(e) => updateState("innerGridCols", e.target.value)}
        >
          <option value="" disabled>
            Seçiniz...
          </option>
          {isProductGallery ? (
            <>
              <option value="1fr 1fr">1fr 1fr (2 Sütun - Yan Yana)</option>
              <option value="1fr">1fr (Tek Sütun - Alt Alta)</option>
              <option value="1fr 2fr">1fr 2fr (1:2 Oran)</option>
              <option value="2fr 1fr">2fr 1fr (2:1 Oran)</option>
              <option value="100px 1fr">100px 1fr (Sabit + Esnek)</option>
              <option value="auto 1fr">auto 1fr (İçeriğe Göre + Esnek)</option>
            </>
          ) : (
            <>
              <option value="1fr">1fr (Tek Sütun)</option>
              <option value="1fr 1fr">1fr 1fr (2 Eşit)</option>
              <option value="1fr 3fr">
                1fr 3fr (1:3 Oran - İkon Dar, Metin Geniş)
              </option>
              <option value="100px 1fr">
                100px 1fr (Sabit İkon, Esnek Metin)
              </option>
              <option value="auto 1fr">
                auto 1fr (İçeriğe Göre İkon, Esnek Metin)
              </option>
            </>
          )}
        </select>
        <p className={descClass}>
          <span
            className={`font-bold ${
              isProductGallery ? "text-blue-400" : "text-purple-400"
            }`}
          >
            {isProductGallery ? "Ürün Kartı Sütunları:" : "Kart İçi Sütunlar:"}
          </span>{" "}
          {isProductGallery ? (
            "Ürün kartının içindeki sütun yapısını tanımlar. Görsel, ürün adı ve fiyat alt alta olacağı için tek sütun (1fr) kullanılır."
          ) : (
            <>
              Her kartın içindeki sütun yapısını tanımlar. İkon (sol) ve
              metinler (sağ) için alanları belirler.
              <span className="font-mono text-slate-400"> 1fr 3fr</span> ikon
              için 1 birim, metinler için 3 birim alan oluşturur.
            </>
          )}
        </p>
      </div>

      {/* Metin Satırları */}
      <div>
        <label className={labelClass}>
          {isProductGallery ? "Ürün Kartı Satırları" : "Metin Satırları"}{" "}
          (grid-template-rows)
        </label>
        <select
          className={selectClass}
          value={state.innerTextRows}
          onChange={(e) => updateState("innerTextRows", e.target.value)}
        >
          <option value="" disabled>
            Seçiniz...
          </option>
          {isProductGallery ? (
            <>
              <option value="auto">auto (Varsayılan - İçeriğe göre)</option>
              <option value="auto auto auto">
                auto auto auto (Görsel, Ad, Fiyat - İçeriğe Göre)
              </option>
              <option value="2fr 1fr 1fr">
                2fr 1fr 1fr (Görsel 2 Birim, Ad 1 Birim, Fiyat 1 Birim)
              </option>
            </>
          ) : (
            <>
              <option value="auto">auto (Varsayılan - İçeriğe göre)</option>
              <option value="1fr">1fr (Tek Satır)</option>
              <option value="1fr 1fr">1fr 1fr (2 Eşit Satır)</option>
              <option value="1fr 2fr">
                1fr 2fr (Başlık 1 Birim, Açıklama 2 Birim)
              </option>
              <option value="auto 1fr">
                auto 1fr (Başlık İçeriğe Göre, Açıklama Esnek)
              </option>
            </>
          )}
        </select>
        <p className={descClass}>
          <span
            className={`font-bold ${
              isProductGallery ? "text-blue-400" : "text-purple-400"
            }`}
          >
            {isProductGallery ? "Ürün Kartı Satırları:" : "Metin Satırları:"}
          </span>{" "}
          {isProductGallery ? (
            <>
              Ürün kartının içindeki satır yapısını tanımlar. Görsel (üst), ürün
              adı (orta) ve fiyat (alt) için yükseklikleri belirler.
              <span className="font-mono text-slate-400">
                {" "}
                2fr 1fr 1fr
              </span>{" "}
              görsel için 2 birim, ad ve fiyat için 1&apos;er birim yükseklik
              oluşturur.
            </>
          ) : (
            <>
              Kart içindeki metin alanının satır yapısını tanımlar. Başlık ve
              açıklama için yükseklikleri belirler.
              <span className="font-mono text-slate-400"> 1fr 2fr</span> başlık
              için 1 birim, açıklama için 2 birim yükseklik oluşturur.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
