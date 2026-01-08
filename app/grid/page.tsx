"use client";
import React, { useState, useEffect } from "react";
import { tasks } from "./data";
import Sidebar from "./components/Sidebar";
import GameArea from "./components/GameArea";
import { CodePanel } from "./components/CodePanel";
import { CelebrationDialog } from "./components/CelebrationDialog";

export default function GridGame() {
  // Load current task from localStorage on mount, default to 0
  const [currentTask, setCurrentTask] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("grid-game-current-task");
      if (saved !== null) {
        const taskIndex = parseInt(saved, 10);
        // Validate the task index is within bounds
        if (taskIndex >= 0 && taskIndex < tasks.length) {
          return taskIndex;
        }
      }
    }
    return 0;
  });
  const [showGridLines, setShowGridLines] = useState(true);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  // Helper function to get initial state for a task
  const getInitialState = (taskIndex: number) => {
    // Task 0 (görev 1) starts with 3 columns
    const initialGridCols = taskIndex === 0 ? "1fr 1fr 1fr" : "";

    // Task 16 (taskIndex 15) - Product Gallery: Start with wrong layout
    // Target: 3 columns, innerGridCols: "1fr", innerTextRows: "2fr 1fr 1fr" or "auto auto auto"
    // Start with: 2 columns, innerGridCols: "1fr 1fr" (2 columns), innerTextRows: "1fr 1fr" (2 equal rows)
    const isTask16 = taskIndex === 15;

    return {
      // Container Defaults
      gridCols: isTask16 ? "1fr 1fr" : initialGridCols, // Start with 2 columns for task 16
      gridRows: "",
      gridTemplate: "", // Shorthand için
      isShorthandMode: false, // Mod Switcher
      gap: "10px",

      // Kutu 1
      box1Span: "",
      box1Col: "",
      box1Row: "",
      box1Area: "", // YENİ

      // Kutu 2
      box2Col: "",
      box2Row: "",
      box2Area: "", // YENİ

      // Kutu 3
      box3Col: "",
      box3Row: "",
      box3Area: "", // YENİ

      // Nested Grid
      // Task 16: Start with 2 columns and 2 equal rows (wrong layout)
      // Other nested tasks: Start with 1 column and 1 row
      innerGridCols: isTask16 ? "1fr 1fr" : "1fr",
      innerTextRows: isTask16 ? "1fr 1fr" : "1fr",
    };
  };

  // BAŞLANGIÇ STATE'İ - Initialize based on restored task
  const [state, setState] = useState(() => {
    // Get the initial task index (from localStorage or default 0)
    let initialTask = 0;
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("grid-game-current-task");
      if (saved !== null) {
        const taskIndex = parseInt(saved, 10);
        if (taskIndex >= 0 && taskIndex < tasks.length) {
          initialTask = taskIndex;
        }
      }
    }
    return getInitialState(initialTask);
  });

  const updateState = (key: string, value: string | boolean) => {
    setState((prev) => ({ ...prev, [key]: value }));
    // Kullanıcıya ipucu vermek için basit bir kontrol
    if (value !== "auto" && !infoMessage && currentTask > 5) {
      setInfoMessage(
        "Grid Flow: Bir kutunun yeri değişince diğerleri otomatik kayabilir."
      );
      setTimeout(() => setInfoMessage(null), 3000);
    }
  };

  const currentTaskData = tasks[currentTask];
  const isTaskComplete = currentTaskData.check(state);

  // Save current task to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("grid-game-current-task", currentTask.toString());
    }
  }, [currentTask]);

  const handleNextTask = () => {
    if (currentTask < tasks.length - 1) {
      const nextTask = currentTask + 1;
      setCurrentTask(nextTask);

      // Her yeni görevde kutu ayarlarını ve modları sıfırla
      const nextTaskState = getInitialState(nextTask);
      setState((prev) => ({
        ...prev,
        isShorthandMode: false,
        gridTemplate: "",

        box1Span: "",
        box1Col: "",
        box1Row: "",
        box1Area: "",
        box2Col: "",
        box2Row: "",
        box2Area: "",
        box3Col: "",
        box3Row: "",
        box3Area: "",

        // Reset container and nested grid to initial state for next task
        gridCols: nextTaskState.gridCols,
        gridRows: nextTaskState.gridRows,
        innerGridCols: nextTaskState.innerGridCols,
        innerTextRows: nextTaskState.innerTextRows,
      }));
    } else {
      // Show celebration dialog instead of alert
      setShowCelebration(true);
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

      <CodePanel state={state} taskIndex={currentTask} />

      {/* Celebration Dialog */}
      <CelebrationDialog
        isOpen={showCelebration}
        onClose={() => setShowCelebration(false)}
      />
    </div>
  );
}
