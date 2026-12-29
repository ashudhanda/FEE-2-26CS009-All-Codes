// ======================================================================
// 03. shopingapp — Header, Navbar, Aside, Card, CardList, Footer components
// FEE-2 (26CS009) | Category: 01-components-and-props
// Ye file sirf padhne ke liye hai: project ke saare src files ek jagah.
// Chalana ho to projects/01-components-and-props/shopingapp me npm install, phir npm run dev.
// ======================================================================


// ----------------------------------------------------------------------
// FILE: src/App.jsx
// ----------------------------------------------------------------------


import "./App.css"
import Header from "./component/Header"
import Navbar from "./component/Navbar"
import Aside from "./component/Aside"
import Footer from "./component/Footer"
import CardList from "./component/CardList"
function App(){
  return (<>
      <div className="container">
          <Header/>
          <Navbar/>
          <div className="main">
            <Aside/>
            <div className="content">
                <h1>Product</h1>
                <CardList/>
            </div>
          </div>
          <Footer/>
      </div>
  </>)
}
export default App


// ----------------------------------------------------------------------
// FILE: src/component/Aside.jsx
// ----------------------------------------------------------------------


function Aside(){
return (<>
    <div className="aside">
        <h1>Category</h1>
        <ul>
            <li>Fire Tv</li>
            <li>Electronics</li>
            <li>Mobile</li>
            <li>Home & Kitchen</li>
            <li>Fashion</li>
        </ul>
    </div>
</>)
}
export default Aside;


// ----------------------------------------------------------------------
// FILE: src/component/Card.jsx
// ----------------------------------------------------------------------



function Card({data}){
    return (<>
    <div className="card">
        <img src={data.imageUrl} alt="" />
        <h3>{data.title}</h3>
        <h5>Price: $20</h5>
        <button>Add to Cart</button>
    </div>
    </>)
}
export default Card


// ----------------------------------------------------------------------
// FILE: src/component/CardList.jsx
// ----------------------------------------------------------------------


import Card from "./Card"
function CardList(){
    
    const products = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    title: "Running Shoes"
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    title: "Smart Watch"
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    title: "Headphones"
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    title: "Camera"
  },
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    title: "Running Shoes"
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    title: "Smart Watch"
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    title: "Headphones"
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    title: "Camera"
  },{
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    title: "Running Shoes"
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    title: "Smart Watch"
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    title: "Headphones"
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    title: "Camera"
  }
      ]

    return (<>
        <div className="cardlist">
            {
                products.map((val)=>(
                    <Card data={val}/>
                ))
            }
        </div>
    </>)

}
export default CardList


// ----------------------------------------------------------------------
// FILE: src/component/Footer.jsx
// ----------------------------------------------------------------------



function Footer()
{
    return (<>
        <div className="footer">
            <h1>copyright@2026</h1>
        </div>
    </>)
}
export default Footer


// ----------------------------------------------------------------------
// FILE: src/component/Header.jsx
// ----------------------------------------------------------------------



function Header(){
    return (<>
        <div className="header">
            <h1>Amazon</h1>
            <button>Cart</button>
        </div>
    </>)
}
export default Header


// ----------------------------------------------------------------------
// FILE: src/component/Navbar.jsx
// ----------------------------------------------------------------------



function Navbar(){
    return (<>
        <div className="navbar">
            <a href="">Home</a>
            <a href="">Prime Video</a>
            <a href="">Sell</a>
            <a href="">Bestsellers</a>
            <a href="">Amazon Pay</a>
            <a href="">About</a>
        </div>
    </>)
}
export default Navbar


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
