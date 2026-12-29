// ======================================================================
// 20. infinitescroll — Infinite scroll, IntersectionObserver, axios
// FEE-2 (26CS009) | Category: 05-lists-search-and-filter
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/05-lists-search-and-filter/infinitescroll me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------


import React from 'react'
import {useState,useEffect,useRef} from "react"
import axios from "axios"
import "./App.css"
const App = () => {
  const [product,setProducts] = useState([]);
  const [visibleCount,setVisibleCount] = useState(8);
  const loadref = useRef(null);

  useEffect(()=>{

    const getProduct = async ()=>{
          const res = await axios.get("https://fakestoreapi.com/products");
          setProducts(res.data);
    }
    getProduct();
  },[]);


  useEffect(()=>{
    const observer = new IntersectionObserver((entries)=>{
          if(entries[0].isIntersecting){
            setVisibleCount(prev=>Math.min(prev+4,product.length));
          }
    },{threshold:0.5});

    let loader = loadref.current;
    if(loader)
      observer.observe(loader);

    return ()=>observer.disconnect();
  },[visibleCount,product.length]);

  return (
    <div>
      <h1>Product List</h1>
      <div className="productList">
        {product.slice(0,visibleCount).map((val)=>(
          <div className="product">
            <img src={val.image} alt="" />
            <h4>{val.title}</h4>
          </div>
        ))}
      </div>

      <div ref={loadref}>
          {visibleCount<product.length?"scroll for more product":
          "all product visible"}
      </div>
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
