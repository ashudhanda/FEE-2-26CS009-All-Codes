// ======================================================================
// 23. portfolioc — Portfolio routes, useNavigate, login page
// FEE-2 (26CS009) | Category: 07-routing
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/07-routing/portfolioc me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------








import React from 'react'
import Header from './component/Header'
import "./App.css"
import Home from './component/Home'
import Login from "./component/login"
import {Routes,Route,useNavigate} from "react-router-dom"
import About from './component/About'

const App = () => {



  return (
    <>
      <div className="container">
        <Header />
      </div>
      

      <Routes>
        <Route path="/home" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/about" element={<About/>}/>
      </Routes>



    </>

  )
}

export default App


// ----------------------------------------------------------------------
// FILE: src/component/About.jsx
// ----------------------------------------------------------------------

import React from 'react'

const About = () => {
  return (
    <div>
        <h1>About Page</h1>
    </div>
  )
}

export default About


// ----------------------------------------------------------------------
// FILE: src/component/Header.jsx
// ----------------------------------------------------------------------




import React from 'react'
import {Link,NavLink} from "react-router-dom"
const Header = () => {
  return (
   <div className="header">
    <h1>Codespot</h1>
    <nav>
        <NavLink to="home" className={({isActive})=>isActive?"active":""}>Home</NavLink>
        <NavLink to="about">About</NavLink>
        <NavLink to="service">Service</NavLink>
        <NavLink to="contact" className={({isActive})=>isActive?"active":""}>Contact</NavLink>
        <NavLink to="login" className={({isActive})=>isActive?"active":""}>Login</NavLink>
        </nav>
   </div>
  )
}

export default Header


// ----------------------------------------------------------------------
// FILE: src/component/Home.jsx
// ----------------------------------------------------------------------




import React from 'react'
import {useNavigate} from "react-router-dom"

const Home = () => {

    const nav = useNavigate();

function move(){
    nav("/login");
}
  return (
    <>
    <div id="contain">
            <h1>Home page</h1>
            <br />
            <button onClick={move}>Login</button>

    </div>
    </>
  )
}

export default Home


// ----------------------------------------------------------------------
// FILE: src/component/login.jsx
// ----------------------------------------------------------------------

import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    console.log("Email:", email);
    console.log("Password:", password);

    alert("Login Successful!");
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">Login</button>

        <p className="signup-text">
          Don't have an account? <a href="/">Sign Up</a>
        </p>
      </form>
    </div>
  );
}

export default Login;


// ----------------------------------------------------------------------
// FILE: src/main.jsx
// ----------------------------------------------------------------------

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router-dom"

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
