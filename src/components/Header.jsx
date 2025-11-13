import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <>

      <nav className='bg-amber-800 p-4'>
        <ul className='flex space-x-6'>
          <li>
            <Link to="/Home" className='text-white hover:text-amber-300'>Home</Link>
          </li>
          <li>
            <Link to="/About" className='text-white hover:text-amber-500'>About</Link>
          </li>
          <li>
            <Link to="/Contact" className='text-white hover:text-amber-300'>Contact</Link>
          </li>
        </ul>
      </nav>
    </>
  )
}

export default Header