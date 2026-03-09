import React from 'react'
import { useState, useId } from 'react'
import '../App.css'
import { useAuth } from '../ContextAuth'

const Signup = () => {
   const[email, setEmail]=useState('')
   const[password, setPassword]=useState('')
   const [username, setUsername]= useState('')

   const emailId= useId()
   const passwordId=useId()
   const usernameId=useId()

   const {handleSignup, error}=useAuth()

   const submitHandler =(e)=>{
     e.preventDefault()

     const form= e.target
     const formData= new FormData(form)

     handleSignup(formData)
   }
  return (
    <div className='login-container'>
        <form onSubmit={submitHandler} className='form-container'>
           <h1 className='heading'>Signup Page</h1>
            <label htmlFor={emailId}>Username</label>
           <input 
           type='text'
           id={usernameId}
           name='username'
           placeholder='enter Username'
           className='input'
           value={username}
           onChange={(e)=>setUsername(e.target.value)}
           />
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
           <button type='submit' className='login-btn'>Signup</button>
           <p className='signup-link'>&copy; 2026 Origin. All Rights Reserved.</p>
        </form>
    </div>
  )
}

export default Signup