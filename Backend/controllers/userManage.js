const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient()
const bcrypt = require("bcrypt");
const jwt= require('jsonwebtoken')
require('dotenv').config()

const postUsers= async (req,res, next)=>{
   try{
    const {email, password, username} = req.body

    const userData= await prisma.user.findUnique({
      where: {
         email : email
      }
    })

    if(userData){
      return res.status(409).json({
         error : 'user already exists!'
      })
    }

    const hashPass= await bcrypt.hash(password, 10)


    const createUser= await prisma.user.create({
      data: {
         email: email,
         username: username,
         password: hashPass
      }
    })

    const token= jwt.sign(
         {id:createUser.id, email: createUser.email},
          process.env.MY_SECRET,
         {expiresIn: "1h"}
      )

   res.cookie('access_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 3600000
   })

    res.status(201).json({
      message: 'user created successfully'
      // user: {
      //    id: createUser.id,
      //    email:createUser.email
      // },
    })

   }catch(err){
    next(err)
   }
}

const getUsers= async(req, res, next)=>{
   try{
      const {email, password}= req.body

      const user= await prisma.user.findUnique({
         where: {email}
      })
      
      console.log(user?.loginAttempts, user?.lockUntil);
      if(!user){
       res.status(401).json({
         error : 'Invalid credentials!'
       })
       return
      }
      

      if(user.lockUntil && user.lockUntil> new Date()){
         return res.status(429).json({
            error: 'Too many attempts account locked'
         })
      }

       const isMatch= await bcrypt.compare(password, user.password)

      const max_attempts=3
      if(!isMatch){

         if(user.loginAttempts >= max_attempts){
          
           await prisma.user.update({
             where : {id: user.id},
             data: {
               loginAttempts: 0,
               lockUntil: new Date(Date.now() + 1 * 60 * 1000)
             }
           })
            res.status(429).json({
               error : 'Too many attempts account locked'
            })
            return
         }

         user.loginAttempts += 1

         await prisma.user.update({
           where: { id: user.id },
          data: { 
            loginAttempts: user.loginAttempts
          }
          });
   
  console.log(user.loginAttempts, user.lockUntil)

         return res.status(401).json({
          error : 'Incorrect Password'
         })
      }

      await prisma.user.update({
         where: {id: user.id},
         data: {
            loginAttempts: 0,
            lockUntil: null
         }
      })

      const token= jwt.sign(
         {id:user.id, email: user.email},
          process.env.MY_SECRET,
         {expiresIn: "1h"}
      )

      res.cookie('access_token', token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 3600000
      }).json({
         message: 'token sent'
      //    user: {
      //    id: user.id,
      //    email:user.email
      // },
      })

   }catch(err){
      next(err)
   }
}

const getData=(req,res, next)=>{
  try{
   res.json({data: req.user})
  }catch(error){
   next(err)
  }
}

module.exports={getUsers, postUsers, getData}