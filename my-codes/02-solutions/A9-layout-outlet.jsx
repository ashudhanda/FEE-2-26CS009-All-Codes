// ======================================================================
// A9. Layout + Outlet
// Brio ka likha solution code
// ======================================================================

import { BrowserRouter, Routes, Route, NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <nav>
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <Outlet /> {/* yaha child page render hota hai */}
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<h1>Home</h1>} />
          <Route path="about" element={<h1>About</h1>} />
          <Route path="projects" element={<h1>Projects</h1>} />
          <Route path="contact" element={<h1>Contact</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

// ------------------------------------------------------------------
// Notes:
// `NavLink` active state deta hai, `Link` nahi — ye MCQ point hai.
