import React from 'react'
import '../App.css'
import { Link } from 'react-router-dom'
import { useAuth } from '../ContextAuth'

const Navbar = () => {
  const {user, logout}=useAuth()

  return (
   <>
     <header className='header-container'>
        <h1>DukaLetu</h1>

        <nav className='nav-container'>
            <ul>
              {user ? (
                  <li><Link to='#' onClick={logout}>Logout</Link></li>
              ):(
                <>
                <li><Link to='/login'>Login</Link></li>
                <li><Link to='/signup'>SignUp</Link></li>
                </>
              )}
                
            </ul>
        </nav>

        <div className='profile-cont'>
          <ul>
            <li><Link to='/profile'>Profile</Link></li>
          </ul>
        </div>
     </header>
   </>
  )
}

export default Navbar