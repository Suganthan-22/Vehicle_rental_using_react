import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const isLoggedIn = localStorage.getItem("login") === "true"

  return (
    <div className='navbar-container'>
      <nav className='navbar'>
        <div className="logo">VehicleRent</div>
        <div className='nav-links'>
          <NavLink to="/" className="nav-link">Home</NavLink>
          {!isLoggedIn && <NavLink to="/signup" className="nav-link">Login | Register</NavLink>}
      
          <NavLink to="/postVehicles" className="nav-link">Post Vehicles</NavLink>
          {isLoggedIn && <NavLink to="/profile" className="nav-link">Profile</NavLink>}
          
        </div>
      </nav>
    </div>
  )
}
