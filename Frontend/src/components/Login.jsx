import React from 'react'
import { useState, useId } from 'react'
import '../App.css'
import { Link } from 'react-router-dom'
import { useAuth } from '../ContextAuth'

const Login = () => {
   const[email, setEmail]=useState('')
   const[password, setPassword]=useState('')

   const emailId= useId()
   const passwordId=useId()

   const {handleLogin, error}= useAuth()

   const submitHandler =(e)=>{
     e.preventDefault()

     const form= e.target
     const formData= new FormData(form)

     handleLogin(formData)
   }
  return (
    <div className='login-container'>
        <form onSubmit={submitHandler} className='form-container'>
           <h1 className='heading'>Login Page</h1>
            {/* email */}
           <label htmlFor={emailId}>Email</label>
           <input 
           type='text'
           id={emailId}
           name='email'
           placeholder='enter email'
           className='input'
           value={email}
           required
           onChange={(e)=>setEmail(e.target.value)}
           />

           {/* password */}
           <label htmlFor={passwordId}>Password</label>
           <input 
           type='password'
           id={passwordId}
           name='password'
           placeholder='enter password'
           className='input'
           value={password}
           required
           onChange={(e)=>setPassword(e.target.value)}
           />
           {error && <p className="error">{error}</p>}
           <button type='submit' className='login-btn'>Login</button>
           <p className='signup-link'>Dont have an Account <Link to='/signup'>Signup</Link>.</p>
        </form>
    </div>
  )
}

export default Login