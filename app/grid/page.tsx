"use client";
import React, { useState } from "react";
import { tasks } from "./data";
import Sidebar from "./components/Sidebar";
import GameArea from "./components/GameArea";
import CodePanel from "./components/CodePanel";

export default function GridGame() {
  const [currentTask, setCurrentTask] = useState(0);
  const [showGridLines, setShowGridLines] = useState(true);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  // BAŞLANGIÇ STATE'İ
  const [state, setState] = useState({
    gridCols: "1fr 1fr 1fr", // Task 1 için hatalı başlangıç
    gridRows: "auto",
    gap: "10px",
    
    // Kutu 1
    box1Span: "auto",
    box1Col: "auto",
    box1Row: "auto",
    
    // Kutu 2
    box2Col: "auto",
    box2Row: "auto",
    
    // Kutu 3
    box3Col: "auto",
    box3Row: "auto",
    
    // Nested Grid
    innerGridCols: "1fr",
    innerTextRows: "1fr",
  });

  const updateState = (key: string, value: string) => {
    setState((prev) => ({ ...prev, [key]: value }));
    if (value !== "auto" && !infoMessage && currentTask > 5) {
        setInfoMessage("Grid Flow: Bir kutunun yeri değişince diğerleri otomatik kayabilir.");
        setTimeout(() => setInfoMessage(null), 3000);
    }
  };

  const currentTaskData = tasks[currentTask];
  // Check fonksiyonunu çağırırken state'i gönderiyoruz
  const isTaskComplete = currentTaskData.check(state);

  const handleNextTask = () => {
    if (currentTask < tasks.length - 1) {
      const nextTask = currentTask + 1;
      setCurrentTask(nextTask);
      
      // Her yeni görevde kutu ayarlarını sıfırla ki kullanıcı temiz başlasın
      // Ancak Nested grid'e geçerken container'ı koruyabiliriz veya onu da sıfırlayabiliriz.
      setState(prev => ({ 
          ...prev, 
          box1Span: 'auto', box1Col: 'auto', box1Row: 'auto', 
          box2Col: 'auto', box2Row: 'auto',
          box3Col: 'auto', box3Row: 'auto',
          gridCols: nextTask === 14 ? '1fr 1fr' : '1fr 1fr 1fr' // Nested grid için 2 sütun hazırla
      }));
      
    } else {
      alert("Tebrikler! CSS Grid eğitimini başarıyla tamamladın! 🏆");
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans bg-slate-950 text-slate-200">
      <Sidebar 
        state={state}
        updateState={updateState}
        currentTaskData={currentTaskData}
        taskIndex={currentTask}
        totalTasks={tasks.length}
        showGridLines={showGridLines}
        toggleGridLines={() => setShowGridLines(!showGridLines)}
      />

      <GameArea 
        state={state}
        currentTaskData={currentTaskData}
        taskIndex={currentTask}
        handleNextTask={handleNextTask}
        isTaskComplete={isTaskComplete}
        showGridLines={showGridLines}
        infoMessage={infoMessage}
        totalTasks={tasks.length}
      />

      <CodePanel 
        state={state}
        taskIndex={currentTask}
      />
    </div>
  );
}