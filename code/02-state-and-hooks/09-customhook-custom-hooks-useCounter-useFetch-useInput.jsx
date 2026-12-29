// ======================================================================
// 09. customhook — Custom hooks: useCounter, useFetch, useInput
// FEE-2 (26CS009) | Category: 02-state-and-hooks
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/02-state-and-hooks/customhook me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------

/*
Custom Hook: A Custom Hook is a JavaScript function in React that allows you to reuse 
             stateful logic between multiple components.

Rules
Its name must start with use.
It can use other React Hooks like useState, useEffect, useRef, etc.
It helps reuse logic, not UI.

Syntax: 
function useCustomHook() {
  // React Hooks and logic
  return value;
}

*/




/*
import useCounter from "./useCounter"
function App(){

  const {count,increase,decrease}=useCounter();
  return (<>
    <h1>{count}</h1>
    <button onClick={increase}>+</button>
    <button onClick={decrease}>-</button>
  </>)
}
export default App
*/







/*
import useInput from "./useInput"
function App(){

  const name=useInput();
  const pass=useInput();

  return (<>
  <input type="text" {...name} />
  <input type="text" {...pass} />
  <h1>{name.input}</h1>
  <h1>{pass.input}</h1>
  </>)

}
export default App
*/



/*

import useFetch from "./useFetch";

function App() {
  const data = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  return (
    <>
      {data.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </>
  );
}

export default App;
*/


// ----------------------------------------------------------------------
// FILE: src/useCounter.js
// ----------------------------------------------------------------------


import {useState} from "react"
function useCounter(){

    const [count,setCount] = useState(0);

    function increase(){
        setCount(pre=>pre+1)
    }
    function decrease(){
            setCount(pre=>pre-1);
    }
    return {count,increase,decrease}

}
export default useCounter;


// ----------------------------------------------------------------------
// FILE: src/useFetch.js
// ----------------------------------------------------------------------

import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((result) => setData(result));
  }, [url]);

  return data;
}

export default useFetch;


// ----------------------------------------------------------------------
// FILE: src/useInput.js
// ----------------------------------------------------------------------

import {useState} from "react"
function useInput(){

    const [input,setInput]= useState();
    function inputhandle(e){
        setInput(e.target.value)
    } 
    return {input,
        onChange: inputhandle
    }
}

export default useInput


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
