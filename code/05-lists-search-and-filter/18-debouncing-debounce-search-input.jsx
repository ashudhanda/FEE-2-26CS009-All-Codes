// ======================================================================
// 18. debouncing — Debouncing search with setTimeout cleanup
// FEE-2 (26CS009) | Category: 05-lists-search-and-filter
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/05-lists-search-and-filter/debouncing me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------


import {useState,useEffect} from "react"
const App=()=>{
  const [search,setSearch] = useState("");
  const [debounce,setDounce] = useState("");

  useEffect(()=>{
    const timer =setTimeout(()=>{
      setDounce(search)
    },500)
    return ()=>clearInterval(timer);
  },[search])

  useEffect(()=>{
    // API request
    console.log("Send api request")
  },[debounce]);

  return (<>
      <h1>Debounce</h1>
      <input type="search" value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />
      <h3>Search: {search}</h3>
      <h3>Send API Request: {debounce}</h3>
  </>)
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
