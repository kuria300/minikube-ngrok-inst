const express = require('express')
const errorHandler =require('./middleware/errors')
const cors=require('cors')
const app=express()
const PORT= 5000
const getUser= require('./routes/login')
const postUser=require('./routes/signup')
const getData= require('./routes/getData')
const verifyToken = require('./middleware/requireAuth')
const cookieParser= require('cookie-parser')
require('dotenv').config()


const corsOptions = {
 origin: 'http://localhost:5173', 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true 
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())

app.use(express.urlencoded({ extended: true }))

app.get('/',(req, res)=>{
   res.json({ message: `Hello`})
})
app.use('/api/register',postUser)
app.use('/api/login', getUser)
app.use('/api/user', verifyToken, getData)
app.post('/api/logout', (req,res)=>{
   res.clearCookie('access_token', {
    httpOnly: true,
    secure: false,
    sameSite: 'lax'
  })

  res.status(200).json({message: 'logged out'})
})

app.use(errorHandler)
app.listen(PORT, ()=>{
    console.log(`app listening on port ${PORT}`)
})