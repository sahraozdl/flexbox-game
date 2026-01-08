"use client";
import React from "react";

interface GridTemplateSelectProps {
  value: string;
  onChange: (value: string) => void;
  taskIndex: number;
  selectClass: string;
  labelClass: string;
  descClass: string;
}

export default function GridTemplateSelect({
  value,
  onChange,
  taskIndex,
  selectClass,
  labelClass,
  descClass,
}: GridTemplateSelectProps) {
  // Get task-specific options
  const getTaskSpecificOptions = () => {
    // Task 12 (taskIndex 11) needs 4x4 grid
    if (taskIndex === 11) {
      return (
        <>
          <optgroup label="4x4 Grid">
            <option value="repeat(4, 1fr) / repeat(4, 1fr)">
              repeat(4, 1fr) / repeat(4, 1fr) (4x4 Eşit)
            </option>
            <option value="1fr 1fr 1fr 1fr / 1fr 1fr 1fr 1fr">
              1fr 1fr 1fr 1fr / 1fr 1fr 1fr 1fr (4x4 Eşit - Uzun)
            </option>
            <option value="repeat(4, 100px) / repeat(4, 1fr)">
              repeat(4, 100px) / repeat(4, 1fr) (4 Satır Sabit, 4 Sütun Eşit)
            </option>
          </optgroup>
        </>
      );
    }

    // Task 13 (taskIndex 12) needs 5 columns
    if (taskIndex === 12) {
      return (
        <>
          <optgroup label="5 Sütun">
            <option value="auto / repeat(5, 1fr)">
              auto / repeat(5, 1fr) (5 Sütun Eşit)
            </option>
            <option value="auto / 1fr 1fr 1fr 1fr 1fr">
              auto / 1fr 1fr 1fr 1fr 1fr (5 Sütun Eşit - Uzun)
            </option>
          </optgroup>
        </>
      );
    }

    // Add more task-specific options here as needed
    return null;
  };

  // Get general options (always available)
  const getGeneralOptions = () => {
    const options = [
      <option key="1fr" value="1fr / 1fr">
        1fr / 1fr (Tek Sütun)
      </option>,
      <option key="mixed1" value="100px 1fr / 200px 1fr">
        100px 1fr / 200px 1fr
      </option>,
      <option key="3col" value="auto / repeat(3, 1fr)">
        auto / repeat(3, 1fr) (3 Sütun)
      </option>,
      <option key="2x2" value="1fr 1fr / 1fr 1fr">
        1fr 1fr / 1fr 1fr (2x2 Grid)
      </option>,
      <option key="3x3" value="repeat(3, 100px) / repeat(3, 100px)">
        repeat(3, 100px) / repeat(3, 100px) (3x3 Sabit Kareler)
      </option>,
      <option key="header-footer" value="200px 1fr 100px / 1fr">
        200px 1fr 100px / 1fr (Header-Body-Footer / Tek Sütun)
      </option>,
    ];

    // Add 4x4 option for other tasks if not already in task-specific
    if (taskIndex !== 11) {
      options.push(
        <option key="4x4" value="repeat(4, 1fr) / repeat(4, 1fr)">
          repeat(4, 1fr) / repeat(4, 1fr) (4x4 Grid)
        </option>
      );
    }
    // Add 5-column option for other tasks if not task 13
    if (taskIndex !== 12) {
      options.push(
        <option key="5col" value="auto / repeat(5, 1fr)">
          auto / repeat(5, 1fr) (5 Sütun)
        </option>
      );
    }

    return options;
  };

  return (
    <div className="space-y-3 animate-fade-in bg-indigo-900/20 p-2 rounded border border-indigo-500/30">
      <div>
        <label className={`${labelClass} text-indigo-300`}>
          grid-template (Shorthand)
        </label>
        <div className="text-xs text-indigo-400 mb-2 font-mono bg-indigo-950 p-1.5 rounded">
          Syntax: <span className="text-white">rows</span> /{" "}
          <span className="text-white">columns</span>
        </div>
        <select
          className={selectClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="" disabled>
            Seçiniz...
          </option>
          {getTaskSpecificOptions()}
          {getGeneralOptions()}
        </select>
        <p className={descClass}>
          <span className="text-indigo-400 font-bold">Dikkat:</span> Bu özellik
          seçiliyken ayrı ayrı girilen
          <span className="font-mono text-slate-400 ml-1">columns</span> ve
          <span className="font-mono text-slate-400 ml-1">rows</span> ayarları
          devre dışı kalır.
        </p>
      </div>
    </div>
  );
}
