import React from 'react'
import { useAuth } from '../ContextAuth'

const Profile = () => {
    const {user}= useAuth()
  
  return (
    <div>{`Hello ${user.email || 'Guest'}`}</div>
  )
}

export default Profile