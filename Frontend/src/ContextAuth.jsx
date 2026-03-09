import React, { createContext, useState, useContext } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

const authContext= createContext(null)
const ContextAuth = ({children}) => {
const [user, setUser]= useState('')
const [error, setError]=useState(null)

const navigate= useNavigate()


//validate normal login
const handleLogin= async(formData)=>{
   
    const email= formData.get('email')
    const password= formData.get('password')

    if(password.length < 6){
        setError('Password should at least 6 characters!')
        return;
    }
    if(!email.includes('@')){
        setError('Enter a valid email!')
        return;
      }

      const info={
        email,
        password
      }
     try{
         await axios.post('http://localhost:5000/api/login', info, {withCredentials: true})

         const res= await axios.get('http://localhost:5000/api/user', {withCredentials: true})
         setUser(res.data.data)


         setError('')
         navigate('/')
     }catch(error){
        setError(error.response?.data?.error)
        return;
     }

}

const handleSignup= async(formData)=>{

    const username=formData.get('username')
    const email= formData.get('email')
    const password= formData.get('password')

    if(!username.trim()){
        setError('invalid username')
        return;
    }
    if(password.length < 6){
        setError('Password should at least 6 characters!')
        return;
    }
    if(!email.includes('@')){
        setError('Enter a valid email!')
        return;
      }

      const info={
        email,
        username,
        password
      }
     try{
         await axios.post('http://localhost:5000/api/register', info, {withCredentials: true})


         const res= await axios.get('http://localhost:5000/api/user', {withCredentials: true})
         setUser(res.data.data)

         setError('')
         navigate('/')

    
     }catch(error){
        setError(error.response?.data?.error)
        return;
     }
}

const logout=()=>{
    axios.post(
     'http://localhost:5000/api/logout',
      {},
     { withCredentials: true }
     .then(()=> setUser(null))
     .catch(err=> console.error(err))
)
}

  return (
   <>
    <authContext.Provider value={{handleLogin, handleSignup, error, user, setUser, logout}}>
        {children}
    </authContext.Provider>
   </>
  )
}

export default ContextAuth

export const useAuth=()=>{
    return useContext(authContext)
}