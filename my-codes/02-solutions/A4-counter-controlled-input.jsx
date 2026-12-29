// ======================================================================
// A4. Counter + controlled input
// Brio ka likha solution code
// ======================================================================

import { useState } from "react";
export default function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(Math.max(0, count - 1))}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
      <input value={text} onChange={e => setText(e.target.value)} />
      <p>{text} ({text.length} chars)</p>
    </div>
  );
}

// ------------------------------------------------------------------
// Notes:
// Controlled = input ki value React state se bandhi hai (`value` + `onChange` dono).
