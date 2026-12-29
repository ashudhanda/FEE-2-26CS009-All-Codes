// ======================================================================
// 06. liftingstate — Lifting state up, child to parent
// FEE-2 (26CS009) | Category: 02-state-and-hooks
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/02-state-and-hooks/liftingstate me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------

/*
Lifting State Up means moving the state from a child component to their closest common parent
 component so that multiple child components can share and use the same state.

*/


import { useState } from "react";

function App() {
  const [name, setName] = useState("");

  return (
    <>
      <Input name={name} setName={setName} />
      <Display name={name} />
    </>
  );
}

function Input({ name, setName }) {
  return (
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
  );
}

function Display({ name }) {
  return <h2>Hello {name}</h2>;
}

export default App;


// ----------------------------------------------------------------------
// FILE: src/main.jsx
// ----------------------------------------------------------------------

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
