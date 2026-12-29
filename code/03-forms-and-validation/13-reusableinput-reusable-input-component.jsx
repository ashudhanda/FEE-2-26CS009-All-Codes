// ======================================================================
// 13. reusableinput — Reusable InputField component with props
// FEE-2 (26CS009) | Category: 03-forms-and-validation
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/03-forms-and-validation/reusableinput me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------

import InputField from "./InputField"
import { useState } from "react";
const App=()=>{

  const [form,setForm] = useState({
    user:"",
    pass:""
  });

  function handle(e){
    const {name,value} = e.target;
    setForm({...form,[name]:value})
  }
  function save(){
    console.log(form);
  }

  return (<>
        <h1>Resubale Input Component</h1>
        <InputField type="email" name="user" onChange={handle}
          placeholder="Enter username" value={form.user}
        /> <br />
        <InputField type="password" name="pass" onChange={handle}
          placeholder="********" value={form.pass}
        />
        <button onClick={save}>Login</button>
  </>)
}
export default App


// ----------------------------------------------------------------------
// FILE: src/InputField.jsx
// ----------------------------------------------------------------------




import React from 'react'

const InputField = ({type,name,placeholder,value,onChange}) => {
  return (
    <div>
       <input type={type} name={name}  value={value}
       placeholder={placeholder} onChange={onChange}/>
    </div>
  )
}

export default InputField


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
