// ======================================================================
// 24. portalstudent — Protected route, localStorage login, 404 page
// FEE-2 (26CS009) | Category: 07-routing
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/07-routing/portalstudent me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------


import Home from "./pages/Home"
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Navbar from "./pages/Navbar"
import Student from "./pages/Student"
import Profile from "./pages/Profile"
import Protected from "./pages/Protected"
import Dashboard from "./pages/Dashboard"
import Login from "./pages/Login"
import NotFound from "./pages/NotFound"
function App(){
  return (<>

    <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
            <Route path="/student" element={<Student/>}>
                  <Route path="profile" element={<Profile/>}/>
            </Route>
            <Route path="/login" element={<Login/>}/>
            <Route path="/dashboard" element={<Protected><Dashboard/></Protected>}/>
            <Route path="*" element={<NotFound/>}/>
        </Routes>
    </BrowserRouter>

  </>)
}
export default App


// ----------------------------------------------------------------------
// FILE: src/pages/Dashboard.jsx
// ----------------------------------------------------------------------

import React from 'react'
import {useNavigate} from "react-router-dom"

const Dashboard = () => {
    const navigate = useNavigate();
    function logout(){
        localStorage.removeItem("islogin");
        navigate("/login")
    }
  return (
    <div>
      <h1>Dashboard Page</h1>
      <button onClick={logout}>Logout</button>
    </div>
  )
}

export default Dashboard


// ----------------------------------------------------------------------
// FILE: src/pages/Home.jsx
// ----------------------------------------------------------------------





import React from 'react'

const Home = () => {
  return (
    <>
        <h1>Welcome to Student portal</h1>
    </>
  )
}

export default Home


// ----------------------------------------------------------------------
// FILE: src/pages/Login.jsx
// ----------------------------------------------------------------------

import React from 'react'
import { useNavigate } from 'react-router-dom';
const Login = () => {
    const navigate = useNavigate();

function change(){
    localStorage.setItem("islogin","true");
    navigate("/dashboard");
}

  return (
    <div>
      <h1>Login page</h1>
      <button onClick={change}>Login</button>
    </div>
  )
}

export default Login


// ----------------------------------------------------------------------
// FILE: src/pages/Navbar.jsx
// ----------------------------------------------------------------------




import React from 'react'
import {Link} from "react-router-dom"
const Navbar = () => {
  return (
    <div>
        <Link to="/">Home</Link> {" | "}
        <Link to="/student">Student</Link> {" | "}
        <Link to="/login">Login</Link>
        <Link to="/dashboard">Dashboard</Link>
        <hr />
    </div>
  )
}

export default Navbar


// ----------------------------------------------------------------------
// FILE: src/pages/NotFound.jsx
// ----------------------------------------------------------------------

import {Link} from "react-router-dom"
function NotFound() { return ( <div className="page not-found"> <h1>404</h1> <h2>Page Not Found</h2> <p> Sorry, the page you are looking for does not exist. </p> <Link to="/" className="btn"> Go to Home </Link> </div> ); }

export default NotFound;


// ----------------------------------------------------------------------
// FILE: src/pages/Profile.jsx
// ----------------------------------------------------------------------


import React from 'react'

const Profile = () => {
  return (
    <div>
        <h1>Name:Rahul</h1>
        <h1>course: CSE</h1>
    </div>
  )
}

export default Profile


// ----------------------------------------------------------------------
// FILE: src/pages/Protected.jsx
// ----------------------------------------------------------------------



import { Navigate } from 'react-router-dom';
import React from 'react'

const Protected = ({children}) => {
    const isLogin=localStorage.getItem("islogin");
    if(!isLogin) return (<Navigate to="/login"/>)
  return (
    <div>
      {children}
    </div>
  )
}

export default Protected


// ----------------------------------------------------------------------
// FILE: src/pages/Student.jsx
// ----------------------------------------------------------------------



import React from 'react'
import {Link,Outlet} from "react-router-dom"
const Student = () => {
  return (
    <div>
      <h1>Student portal</h1>
      <nav>
        <Link to="profile">Profile</Link> {" | "}
        <Link to="courses">Courses</Link>
      </nav>
      <hr />
      <Outlet/>
    </div>
  )
}

export default Student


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
