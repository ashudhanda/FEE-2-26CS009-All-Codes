// ======================================================================
// 15. tab — Tabs UI with active state
// FEE-2 (26CS009) | Category: 04-ui-patterns
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/04-ui-patterns/tab me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------



import {useState} from "react"
import Order from "./Order";
function App(){

  const [page,setPage] = useState("profile");

    return (<>
        <h1>My Account</h1>
        <button onClick={()=>setPage("profile")}>Profile</button>
        <button onClick={()=>setPage("orders")} >Orders</button>
        <button onClick={()=>setPage("setting")} >Setting</button>
        <hr />

      {page =="profile" && <h1>Profile Page</h1>}
      {page =="orders" && <Order/>}
      {page =="setting" && <h1>Setting Page</h1>}


  </>)
}
export default App


// ----------------------------------------------------------------------
// FILE: src/Order.jsx
// ----------------------------------------------------------------------





import React from 'react'

const Order = () => {
  return (
    <div>
      <table>
        <tr>
            <td>Order Id</td>
            <td>Order Name</td>
            <td>Price</td>
        </tr>
        <tr>
            <td>101</td>
            <td>Laptop</td>
            <td>$1000</td>
        </tr>
      </table>
    </div>
  )
}

export default Order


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
