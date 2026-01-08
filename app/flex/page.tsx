"use client";
import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import GameArea from "./components/GameArea";
import CodePanel from "./components/CodePanel";
import { flexTasks, FlexState } from "./data";

export default function FlexGame() {
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);

  // Başlangıç State
  const [state, setState] = useState<FlexState>({
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "stretch",
    flexWrap: "nowrap",
    alignContent: "stretch",
    gap: "10px",

    item1AlignSelf: "auto",
    item2Grow: "0",
    item3Order: "0",
  });

  const currentTask = flexTasks[currentTaskIndex];
  const isTaskComplete = currentTask.check(state);

  const updateState = (key: string, value: string) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const handleNextTask = () => {
    if (currentTaskIndex < flexTasks.length - 1) {
      setCurrentTaskIndex((prev) => prev + 1);
      // Reset State for next task
      setState({
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "stretch",
        flexWrap: "nowrap",
        alignContent: "stretch",
        gap: "10px",
        item1AlignSelf: "auto",
        item2Grow: "0",
        item3Order: "0",
      });
    } else {
      alert("Tebrikler! Flexbox eğitimini tamamladın! 🎉");
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans bg-slate-950 text-slate-200">
      <Sidebar
        state={state}
        updateState={updateState}
        currentTask={currentTask}
        taskIndex={currentTaskIndex}
        totalTasks={flexTasks.length}
      />

      <GameArea
        state={state}
        currentTask={currentTask}
        isTaskComplete={isTaskComplete}
        handleNextTask={handleNextTask}
      />

      <CodePanel state={state} />
    </div>
  );
}
