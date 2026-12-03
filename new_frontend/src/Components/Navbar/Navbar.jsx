import React, { useContext, useRef, useState } from 'react'
import './Navbar.css'

import logo from '../Assets/logo.png'
import cart_icon from '../Assets/cart icon.png'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../Context/ShopContext'
import nav_dropdown from '../Assets/nav_dropdown.png'
import order_img from '../Assets/orders.png'

export const Navbar = () => {

    const [menu,setMenu] = useState("Shop");
    const {getTotalCartItems} = useContext(ShopContext);
    const menuRef = useRef()

    const dropdown_toggle = (e) => {
        menuRef.current.classList.toggle('nav-menu-visible');
        e.target.classList.toggle('open');
    }

  return (
    <div className='navbar'>
        <div className="nav-logo">
            <img className='navlogo-img' src= {logo} alt="" />
            <p>Zuri by Lindsay</p>
        </div>
        <img className= 'nav-dropdown' onClick={dropdown_toggle} src={nav_dropdown} alt="" />
        <ul ref={menuRef} className="nav-menu">
            <li onClick={()=>{setMenu("Shop")}}><Link style={{textDecoration: 'none'}} to='/'>Shop</Link>{menu==="Shop"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("Rings")}}><Link style={{textDecoration: 'none'}} to='/rings'>Rings</Link>{menu==="Rings"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("Anklets")}}><Link style={{textDecoration: 'none'}} to='/anklets'>Anklets</Link>{menu==="Anklets"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("Wristwatch")}}><Link style={{textDecoration: 'none'}} to='/wristwatch'>Wristwatch</Link>{menu==="Wristwatch"?<hr/>:<></>}</li>
            <li onClick={()=>{setMenu("Others")}}><Link style={{textDecoration: 'none'}} to='/others'>Others</Link>{menu==="Others"?<hr/>:<></>}</li>
        </ul>
        <div className="nav-login-cart">
            {localStorage.getItem('auth-token')
            ?<button onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}}>Logout</button>
            :<Link to='/login'><button>Login</button></Link>}
            <Link to='/orders'><img className = "nav-orders" src={order_img} alt="My Orders" /></Link>
            <Link to='/cart'><img className="cart-img" src={cart_icon} alt="" /></Link>
            <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>
    </div>
  )
}
