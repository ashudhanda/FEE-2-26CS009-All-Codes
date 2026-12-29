// ======================================================================
// 14. modal — Modal open/close, conditional rendering
// FEE-2 (26CS009) | Category: 04-ui-patterns
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/04-ui-patterns/modal me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------



import React from 'react'
import "./App.css"
import {useState} from "react"
const App = () => {

  const [modal,setModal] = useState(false);

  return (
    <div>
      <h1>React Modal</h1>
      <button onClick={()=>setModal(true)}>Open Modal</button>
      {modal && (
        <div className="modal-overlay">
        <div className="modal">
          <h4>Data Saved Successfully</h4>
          <button onClick={()=>setModal(false)}>Close</button>
        </div>
      </div>
      )}
    </div>
  )
}

export default App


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
