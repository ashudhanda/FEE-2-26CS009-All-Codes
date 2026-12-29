// ======================================================================
// 30. cartrtk — Full cart with RTK slices and async fetch
// FEE-2 (26CS009) | Category: 08-context-redux-and-rtk
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/08-context-redux-and-rtk/cartrtk me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------

import "./App.css"
import { useSelector,useDispatch} from "react-redux";
import { addtocart } from "./features/cartSlice";
import { fetchProducts } from './features/productSlice';
import Cart from "./Cart";
function App(){
  const items = useSelector(state=>state.cart.items);
  const dispatch = useDispatch();

  const {product,loading,error} = useSelector(state=>state.products);
  if(loading) return <h1>Loading...</h1>
  if(error) return <h1>Error: {error}</h1>
  
  let productArray = product.data || [];
  


  return (<>
    <div className="container">
      <button onClick={()=>dispatch(fetchProducts())}>Fetch Product</button>
        <h1>Cart count: {items.length}</h1>
          <div className="productlist">
            {productArray.map((product)=>(
              <div className="product">
                  <img src={product.image} alt="" />
                  <h1>{product.name}</h1>
                  <h1>{product.title}</h1>
                  <h1>{product.price}</h1>
                  <button onClick={()=>dispatch(addtocart(product))}>Add to Cart</button>
              </div>
            ))}
          </div>
          <Cart/>
    </div>
  </>)
}
export default App


// ----------------------------------------------------------------------
// FILE: src/Cart.jsx
// ----------------------------------------------------------------------


import React from 'react'
import { useSelector,useDispatch} from "react-redux";
import { clearcart,removecart } from "./features/cartSlice";
const Cart = () => {

    const items = useSelector(state=>state.cart.items);
  const dispatch = useDispatch();


  return (
    <div>
      <h1>Shoping Cart</h1>
       <div className="productlist">
                  {items.map((product)=>(
                    <div className="product">
                        <img src={product.image} alt="" />
                        <h1>{product.name}</h1>
                        <h1>{product.price}</h1>
                        <button onClick={()=>dispatch(removecart(product.id))}>Delete</button>
                    </div>
                  ))}
                </div>
                <button onClick={()=>dispatch(clearcart())}>Delete All</button>
    </div>
  )
}

export default Cart


// ----------------------------------------------------------------------
// FILE: src/features/cartSlice.js
// ----------------------------------------------------------------------


import {createSlice} from "@reduxjs/toolkit"

const cartSlice = createSlice({
    name:"cart", 
    initialState:{items:[]},
    reducers:{
          addtocart:(state,action)=>{
              const product = action.payload;
              const search =state.items.find((val)=>val.id==product.id)
              if(search) {alert("already in add to cart");return};
                state.items.push(product)
          } ,
          clearcart:(state)=>{
            state.items =[]
          },
          removecart:(state,action)=>{
                state.items=state.items.filter((val)=>val.id!==action.payload)
          } 
    } 
});

export const {addtocart,clearcart,removecart} = cartSlice.actions
export default cartSlice.reducer;


// ----------------------------------------------------------------------
// FILE: src/features/productSlice.js
// ----------------------------------------------------------------------

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
    "fetch/product",
    async()=>{
        const res =await fetch("https://fakestoreapi.noksha.dev/api/products");
        const data =await res.json();
        return data;
    }   
)


const productSlice =createSlice({
    name:"product",
    initialState:{
        product:[],
        loading:false,
        error:null
    },
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.pending,(state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchProducts.fulfilled,(state,action)=>{
            state.product = action.payload;
            state.loading = false;
        })
        .addCase(fetchProducts.rejected,(state)=>{
                state.loading = false,
                state.error = "Failed to Fetch"
        })
    }
});

export default productSlice.reducer;


// ----------------------------------------------------------------------
// FILE: src/store/store.js
// ----------------------------------------------------------------------


import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cartSlice"
import productReducer from "../features/productSlice"
const store = configureStore({
    reducer: {
        cart:cartReducer,
        products:productReducer
    }
});
export default store


// ----------------------------------------------------------------------
// FILE: src/main.jsx
// ----------------------------------------------------------------------

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from "react-redux"
import store from "./store/store.js"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
