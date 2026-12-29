// ======================================================================
// 26. cart — Cart with plain useState, no Redux
// FEE-2 (26CS009) | Category: 08-context-redux-and-rtk
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/08-context-redux-and-rtk/cart me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------



import {useState} from "react"
import Navbar from "./Navbar"
import ProductList from "./ProductList";
import Cart from "./Cart";
import Checkout from "./Checkout";
function App(){

  const [cart,setCart] = useState([]);
  return (<>
      <Navbar cart={cart}/>
      <ProductList cart={cart} setCart={setCart}/>
      <Cart cart={cart}/>
      <Checkout cart={cart}/>
  </>)
}
export default App


// ----------------------------------------------------------------------
// FILE: src/Cart.jsx
// ----------------------------------------------------------------------



function Cart({cart}){
    return (<>
            <h1>Shoping Cart</h1>
            {cart.map((val)=>(
                <div style={{border:"2px solid black",margin:"10px"}}>
                <h2>{val.productName}</h2>
                <h2>{val.price}</h2>
                </div>
            ))}
    </>)
}
export default Cart;


// ----------------------------------------------------------------------
// FILE: src/Checkout.jsx
// ----------------------------------------------------------------------



function Checkout({cart}){

const total=cart.reduce((sum,val)=> sum+=val.price,0)

    return (<>
        <h1>Total price: {total}</h1>
    </>)
}
export default Checkout


// ----------------------------------------------------------------------
// FILE: src/Navbar.jsx
// ----------------------------------------------------------------------






function Navbar({cart}){
    return (<>
        <h1>Navbar Cart Count: {cart.length}</h1>
    </>)
}
export default Navbar


// ----------------------------------------------------------------------
// FILE: src/Product.jsx
// ----------------------------------------------------------------------




function Product({cart,setCart,product}){
    function addtocart(){
        setCart([...cart,product])
    }
    return (<>
        <div>
                <h1>ProductName: {product.productName}</h1>
                <h2>Price: {product.price}</h2>
                <button onClick={addtocart}>Add to Cart</button>
        </div>

    </>)
}
export default Product


// ----------------------------------------------------------------------
// FILE: src/ProductList.jsx
// ----------------------------------------------------------------------



import Product from "./Product"
function ProductList({cart,setCart}){

    let product = {
        id:101,
        productName:"Boat Soundbar",
        price: 5000
    }
    return (<>
        <Product product={product} cart={cart} setCart={setCart}/>
    </>)
}
export default ProductList;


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
