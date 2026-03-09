import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'
import Signup from './components/Signup'
import Profile from './components/Profile'

function App() {

  return (
    <>

    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/:id' element={<Home />}/>
      <Route path='/login' element={<Login />}/>
      <Route path='/signup' element={<Signup />}/>
      <Route path='/profile' element={<Profile />} />
    </Routes>
  
    </>
  )
}

export default App
