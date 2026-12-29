// ======================================================================
// 16. toastnotification — Toast notifications
// FEE-2 (26CS009) | Category: 04-ui-patterns
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/04-ui-patterns/toastnotification me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------


import {toast,Toaster} from "sonner"

const App=()=>{
  return (<>
    <h1>Toast Notification</h1>
    <button onClick={()=>toast.success("saved")}>Success</button>
    <button onClick={()=>toast.error("error 404")} >Error</button>
    <button onClick={()=>toast.warning("warning")}>Warning</button>
    <button onClick={()=>toast.info("infor")}>Information</button>
    <Toaster position="top-center"
        richColors
        duration={5000}
        closeButton={true}
        visibleToasts={4}
    />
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
