// ======================================================================
// 22. dynamicrouting — React Router, dynamic route, useParams
// FEE-2 (26CS009) | Category: 07-routing
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/07-routing/dynamicrouting me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------

import React from 'react'
import Product from './pages/Product'
import Detail from './pages/Detail'
import {BrowserRouter,Routes,Route} from "react-router-dom"

const App = () => {
  return (
    <>
      <BrowserRouter>
    <Product/>
        <Routes>
          <Route path="/product/:id" element={<Detail/>}/>
        
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App


// ----------------------------------------------------------------------
// FILE: src/pages/Detail.jsx
// ----------------------------------------------------------------------



import { useParams } from "react-router-dom";
function Detail(){

    const product=[
  {
    "id": 101,
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    "productName": "Wireless Headphones"
  },
  {
    "id": 102,
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    "productName": "Smart Watch"
  },
  {
    "id": 103,
    "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",
    "productName": "Bluetooth Speaker"
  }
]

    const {id}=useParams();
    const display=product.filter((val)=>val.id==Number(id))
    return (<>
        <h1> Product Details</h1>
        <h1>Product Id: {display[0].id} </h1>
        <img src={display[0].image} alt="sdf" />
        <h1>{display[0].productName}</h1>
    </>)
}
export default Detail


// ----------------------------------------------------------------------
// FILE: src/pages/Product.jsx
// ----------------------------------------------------------------------


import {Link} from "react-router-dom"
function Product(){
    return (<>
        <h1>Product List</h1>
        <nav>
            <Link to="/product/101">HeadPhone 101</Link> <br />
            <Link to="/product/102">SmartWatch 102</Link><br />
            <Link to="/product/103">Speaker 103</Link>
        </nav>
    </>)
}
export default Product;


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
