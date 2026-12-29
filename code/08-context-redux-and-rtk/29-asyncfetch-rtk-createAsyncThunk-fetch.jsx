// ======================================================================
// 29. asyncfetch — RTK createAsyncThunk, pending/fulfilled/rejected
// FEE-2 (26CS009) | Category: 08-context-redux-and-rtk
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/08-context-redux-and-rtk/asyncfetch me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------

import React, { useEffect, useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { fetchProduct } from './features/productSlice'

const App = () => {
  const {items,loading,error} = useSelector(state=>state.products)
  let productsArray = [];
if (items && items.products) {
  productsArray = items.products;
}
  
  const dispatch = useDispatch();
  
  function fetchdata(){
       dispatch(fetchProduct()) 
  }

  if(loading) return  <h1> Loadding</h1>
  if(error) return <h1>Failed to fetch</h1>

  return (
    <div>
      {console.log(items)}
      <button onClick={fetchdata}>Fetch Product</button>
      {productsArray.map((val)=>(
        <div>
          <h1>{val.title}</h1>
          <h1>{val.price}</h1>
        </div>
      ))}
    </div>
  )
}

export default App


// ----------------------------------------------------------------------
// FILE: src/features/productSlice.js
// ----------------------------------------------------------------------


import {createAsyncThunk} from "@reduxjs/toolkit"
import {createSlice} from "@reduxjs/toolkit"

export const fetchProduct = createAsyncThunk(
    "products/fetch",
    async()=>{
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        return data 
    }
);

const productSlice = createSlice({
    name:"products",
    initialState:{
        items:[],
        loading: false,
        error:null
    },
    reducers:{},
    extraReducers: (builder)=>{
        builder.addCase(fetchProduct.pending,(state,action)=>{
            state.loading = true;
            state.error= null
        })
        .addCase(fetchProduct.fulfilled,(state,action)=>{
            state.loading = false;
            state.items = action.payload
        })
        .addCase(fetchProduct.rejected,(state)=>{
            state.loading = false,
            state.error = action.error.message;
        })
    }
    
})

export default productSlice.reducer;


// ----------------------------------------------------------------------
// FILE: src/store/store.js
// ----------------------------------------------------------------------

import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/productSlice"


const store = configureStore({
    reducer:{
        products: productReducer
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
import { Provider } from 'react-redux'
import store from "./store/store.js"

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Provider store={store}>
    <App />
  </Provider>  
  </StrictMode>,
)
