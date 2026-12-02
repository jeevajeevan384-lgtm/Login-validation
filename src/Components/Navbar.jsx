import React from 'react'
import { NavLink } from 'react-router-dom'
function Navbar() {
  return (
   <div className="nav-container">
            <div className="nav-menu">
                <NavLink to="/">Home</NavLink>
            </div>
            <div className="nav-menu">
                <NavLink to="/registration">Registration</NavLink>
            </div>
            <div className="nav-menu">
                <NavLink to="/login">Login</NavLink>
            </div>
            <div className="nav-menu">
                <NavLink to="/dash"></NavLink>
            </div>
        </div>
  )
}

export default Navbar