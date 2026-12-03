import React, { useContext, useRef } from 'react'
import './Navbar.css'

import logo from '../Assets/logo.png'
import cart_icon from '../Assets/cart icon.png'
import { Link, useLocation, matchPath } from 'react-router-dom'
import { ShopContext } from '../../Context/ShopContext'
import nav_dropdown from '../Assets/nav_dropdown.png'
import order_img from '../Assets/orders.png'

const menuItems = [
    { label: 'Shop', path: '/' },
    { label: 'Rings', path: '/rings' },
    { label: 'Anklets', path: '/anklets' },
    { label: 'Wristwatch', path: '/wristwatch' },
    { label: 'Others', path: '/others' },
]

export const Navbar = () => {

    const { getTotalCartItems, all_product } = useContext(ShopContext);
    const { pathname } = useLocation();
    const menuRef = useRef()

    const dropdown_toggle = (e) => {
        menuRef.current.classList.toggle('nav-menu-visible');
        e.target.classList.toggle('open');
    }

    const currentPath = pathname.replace(/\/+$/, '') || '/'
    const productMatch = matchPath('/product/:productId', currentPath)

    let activePath = currentPath
    if (productMatch) {
        const product = all_product.find(
            (item) => item.id === Number(productMatch.params.productId)
        )
        activePath = product ? `/${product.category.toLowerCase()}` : null
    }

  return (
    <div className='navbar'>
        <div className="nav-logo">
            <img className='navlogo-img' src={logo} alt="" />
            <p>Zuri by Lindsay</p>
        </div>
        <img className='nav-dropdown' onClick={dropdown_toggle} src={nav_dropdown} alt="" />
        <ul ref={menuRef} className="nav-menu">
            {menuItems.map((item) => (
                <li key={item.path}>
                    <Link style={{ textDecoration: 'none' }} to={item.path}>{item.label}</Link>
                    {activePath === item.path ? <hr /> : null}
                </li>
            ))}
        </ul>
        <div className="nav-login-cart">
            {localStorage.getItem('auth-token')
            ?<button onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}}>Logout</button>
            :<Link to='/login'><button>Login</button></Link>}
            <Link to='/orders'><img className="nav-orders" src={order_img} alt="My Orders" /></Link>
            <Link to='/cart'><img className="cart-img" src={cart_icon} alt="" /></Link>
            <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>
    </div>
  )
}