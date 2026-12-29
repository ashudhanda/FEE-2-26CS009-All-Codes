// ======================================================================
// A8. Router + protected route
// Brio ka likha solution code
// ======================================================================

import { BrowserRouter, Routes, Route, Link, useParams, Navigate } from "react-router-dom";

const ProductDetail = () => <h2>Product {useParams().id}</h2>;
const Protected = ({ children }) =>
  localStorage.getItem("token") ? children : <Navigate to="/login" />;

export default function App() {
  return (
    <BrowserRouter>
      <Link to="/">Home</Link> | <Link to="/products">Products</Link>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/products" element={<h1>List</h1>} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/dashboard" element={<Protected><h1>Dashboard</h1></Protected>} />
        <Route path="/login" element={<h1>Login</h1>} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

// ------------------------------------------------------------------
// Notes:
// `:id` dynamic segment, `useParams()` se milta hai. `*` sabse aakhir me — 404 catch-all.
