import React from 'react'
import { Link, NavLink } from 'react-router'
import { useCart } from 'react-use-cart'

function Navbar() {
  const {totalItems} = useCart();
  return (
    <div>
      <header
  className="header-area header-sticky wow slideInDown"
  data-wow-duration="0.75s"
  data-wow-delay="0s"
>
  <div className="container">
    <div className="row">
      <div className="col-12">
        <nav className="main-nav">
          {/* ***** Logo Start ***** */}
          <NavLink to="/" className="logo"></NavLink>
          {/* ***** Logo End ***** */}
          {/* ***** Menu Start ***** */}
          <ul className="nav">
            <li>
              <NavLink to="/">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/Category">Category</NavLink>
            </li>
            <li>
              <NavLink to="/listing">Listing</NavLink>
            </li>
            <li>
              <NavLink to="/ContactUs">Contact Us</NavLink>
            </li>
            <li>
              <NavLink to="/Products" className="test">Products</NavLink>
            </li>
            <li>
              <NavLink to="/Shopping" className="test">Shop</NavLink>
            </li>
            <li>
              <div className="main-white-button" >
                <NavLink to="/Cart" className='rounded-pill' >
                  <i className="fa fa-plus" style={{color : "#290e8d"}} /><span className='h6' style={{color : "#290e8d"}}>Your Cart</span> <span className='h6' style={{color : "#180d57"}}>({totalItems})</span>
                </NavLink>
              </div>
            </li>
          </ul>
          <a className="menu-trigger">
            <span>Menu</span>
          </a>
          {/* ***** Menu End ***** */}
        </nav>
      </div>
    </div>
  </div>
      </header>

    </div>
  )
}

export default Navbar
   