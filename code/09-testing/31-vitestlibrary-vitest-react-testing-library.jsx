// ======================================================================
// 31. vitestlibrary — Vitest and React Testing Library test
// FEE-2 (26CS009) | Category: 09-testing
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/09-testing/vitestlibrary me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------



import {useState} from "react";
function App(){
  const [count,setCount] = useState(0);
  return (<>
        <h1>Count: {count}</h1>
        <button onClick={()=>setCount(count+1)}>+</button>
  </>)
}
export default App


// ----------------------------------------------------------------------
// FILE: src/App.test.jsx
// ----------------------------------------------------------------------

import {render,screen,cleanup} from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import App from "./App.jsx"
import {test,expect,afterEach} from "vitest"
import userEvent from "@testing-library/user-event"

afterEach(()=>{
    cleanup();
})

test("Check heading count",()=>{
    render(<App/>)
    expect(screen.getByText("Count: 0")).toBeInTheDocument();
    expect(screen.getByRole("button",{name:"+"})).toBeInTheDocument();
})

test("check count increase or not", async ()=>{
    render(<App/>)
    const user = userEvent.setup();
    const btn = screen.getByRole("button",{name:"+"})
    await user.click(btn);
    await user.click(btn);
    await user.click(btn);
    expect(screen.getByText("Count: 3")).toBeInTheDocument();
})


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
