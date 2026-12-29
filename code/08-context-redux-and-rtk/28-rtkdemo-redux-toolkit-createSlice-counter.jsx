// ======================================================================
// 28. rtkdemo — Redux Toolkit createSlice counter
// FEE-2 (26CS009) | Category: 08-context-redux-and-rtk
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/08-context-redux-and-rtk/rtkdemo me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------


import React from 'react'
import {useDispatch,useSelector} from "react-redux"
import { increase,decrease, reset } from './features/counterSlice';
const App = () => {

  const dispatch = useDispatch();
  const count = useSelector(state=>state.count)
  
  return (
    <div>
      <h1>Counter App</h1>
      <h1>{count}</h1>
      <button onClick={()=>dispatch(increase())}>+</button>
      <button onClick={()=>dispatch(decrease())}>-</button>
      <button onClick={()=>dispatch(reset())}>Reset</button>
    </div>
  )
}

export default App


// ----------------------------------------------------------------------
// FILE: src/features/counterSlice.js
// ----------------------------------------------------------------------

import { createSlice } from "@reduxjs/toolkit"

const counterSlice = createSlice({
        name: "counter",
        initialState:{count:0},
        reducers: {
            increase:(state)=>{state.count+=1},
            decrease:(state)=>{state.count-=1},
            reset:(state)=>{state.count=0}
        }
})

export const  {increase,decrease,reset} =counterSlice.actions;
export default counterSlice.reducer


// ----------------------------------------------------------------------
// FILE: src/store/store.js
// ----------------------------------------------------------------------

import { configureStore } from "@reduxjs/toolkit"
import counterReducer from "../features/counterSlice"


const store = configureStore({
    reducer: counterReducer
})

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
