// ======================================================================
// 7. React Router + Params (5-mark / L37–42)
// Brio ka banaya coding template - exam me haath se likhne layak
// ======================================================================

import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";

function UserDetail() {
  const { id } = useParams();
  return <h2>User ID: {id}</h2>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Link to="/">Home</Link> | <Link to="/user/5">User 5</Link>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/user/:id" element={<UserDetail />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

// ------------------------------------------------------------------
// Notes:
// `:id` = dynamic segment, `useParams()` se milta hai, `*` = 404 catch-all.
