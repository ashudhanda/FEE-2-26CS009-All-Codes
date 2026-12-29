// ======================================================================
// 1. To-Do App (10-mark favourite)
// Brio ka banaya coding template - exam me haath se likhne layak
// ======================================================================

import { useState } from "react";

export default function Todo() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  const add = () => {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
    setText("");
  };
  const toggle = (id) =>
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (id) => setTasks(tasks.filter(t => t.id !== id));

  return (
    <div>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={add}>Add</button>
      {tasks.map(t => (
        <p key={t.id}>
          <span onClick={() => toggle(t.id)}
            style={{ textDecoration: t.done ? "line-through" : "none" }}>
            {t.text}
          </span>
          <button onClick={() => remove(t.id)}>X</button>
        </p>
      ))}
    </div>
  );
}

// ------------------------------------------------------------------
// Notes:
// Yaad karne wali line: add = spread, toggle = map, delete = filter. State kabhi direct mutate nahi karte.
