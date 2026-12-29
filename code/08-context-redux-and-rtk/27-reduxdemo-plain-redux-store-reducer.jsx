// ======================================================================
// 27. reduxdemo — Plain Redux store and reducer
// FEE-2 (26CS009) | Category: 08-context-redux-and-rtk
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/08-context-redux-and-rtk/reduxdemo me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------




import React from 'react'
import {useSelector,useDispatch} from "react-redux"

const App = () => {

  const count = useSelector(state=>state.count)
  const dispatch = useDispatch();


  return (
    <div>
      <h1>Counter application</h1>
      <h2>{count}</h2>
      <button onClick={()=>dispatch({type:"increase"})}>+</button>
    </div>
  )
}

export default App


// ----------------------------------------------------------------------
// FILE: src/counterreducer.js
// ----------------------------------------------------------------------


const initialState = {
    count:0
}

const counterreducer = (state=initialState,action)=>{

    switch(action.type){
        case "increase":
            return {...state,count: state.count+1}
        
        default: return state
    }
}

export default counterreducer


// ----------------------------------------------------------------------
// FILE: src/store/store.js
// ----------------------------------------------------------------------


import {createStore} from "redux"
import counterreducer from "../counterreducer";


const store = createStore(counterreducer);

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
