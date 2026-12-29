// ======================================================================
// 25. contextapireact — Context API, createContext, useContext
// FEE-2 (26CS009) | Category: 08-context-redux-and-rtk
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/08-context-redux-and-rtk/contextapireact me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------

import Dashboard from "./pages/Dashboard"
import { createContext } from "react";


export const UserContext= createContext();



function App(){
  let login="React"
  return (<>
    
      <UserContext.Provider value={login}>
        <Dashboard/>
      </UserContext.Provider>

  </>)
}
export default App


// ----------------------------------------------------------------------
// FILE: src/pages/Dashboard.jsx
// ----------------------------------------------------------------------



import React from 'react'
import Profile from './Profile'

const Dashboard = () => {
  return (
    <div>
        <h1>Dashboard</h1>
        <Profile/>
    </div>
  )
}

export default Dashboard


// ----------------------------------------------------------------------
// FILE: src/pages/Profile.jsx
// ----------------------------------------------------------------------

import React from 'react'
import User from './User'

const Profile = () => {
  return (
    <div>
      <h1>Profile</h1>
      <User/>
    </div>
  )
}

export default Profile


// ----------------------------------------------------------------------
// FILE: src/pages/User.jsx
// ----------------------------------------------------------------------


import { UserContext } from "../App";
import { useContext } from "react";
function User(){

    const data=useContext(UserContext);

    return (<>
        <h1>Hello {data}</h1>
    </>)
}
export default User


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
