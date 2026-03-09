import React from 'react'
import Navbar from './Navbar'
import { useLocation, useParams } from 'react-router-dom'
import { useAuth } from '../ContextAuth'
import { useEffect } from 'react'
import axios from 'axios'


const Home = () => {
  const {user}= useAuth()

  return (
    <>
     <Navbar/>

     <section className='feed-container'>
         <h1 style={{marginBottom: '20px'}}>{`Welcome ${user?.email || 'Guest'}`}</h1>
        <h2>DukaLetu is a bright innovative idea that aims to solve the issue of middlemen and sellers.</h2>
     </section>
    </>
  )
}

export default Home