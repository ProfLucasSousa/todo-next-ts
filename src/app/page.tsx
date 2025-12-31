"use client";

import './globals.css'

import { useState } from "react";
import { Task } from "./types";
import TaskItem from "./components/TaskItem";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");

  function addTask() {
    const value = text.trim();
    if (!value) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      text: value,
      done: false,
    };
    setTasks((prev) => [newTask, ...prev]);
    setText("");
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function removeTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  async function ping() {
    const res = await fetch("/api/ping");
    const data = await res.json();
    alert(`API ok: ${data.ok} @ ${data.time}`);
  }

  return (
    <main>
      <h1 className="text-2xl font-semibold mb-4">To-do Next + TS</h1>


      <div className="flex gap-2 mb-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Digite e Enter…"
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          onClick={addTask}
          className="rounded bg-black text-white px-4 py-2"
        >
          adicionar
        </button>
      </div>
      <button onClick={ping} className="rounded border px-3 py-2">
        testar API
      </button>

      <ul>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onRemove={removeTask}
          />
        ))}
      </ul>
    </main>
  );
}
