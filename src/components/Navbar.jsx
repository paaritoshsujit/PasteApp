import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row gap-3 place-content-evenly text-blue-500'>
        <NavLink
        to="/"
        >
            Home
        </NavLink>
        <NavLink
        to='/pastes'>
            Pastes
        </NavLink>
    </div>
  )
}

export default Navbar
