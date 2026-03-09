const express= require('express')

const errorHandler=(err,req,res, next)=>{
    console.error(err.stack)

 const statusCode= err.statusCode || 500
 const errorMessage= err.message ||'Internal Server Error'

 return res.status(statusCode).json({
    success: false,
    status:statusCode,
    message: errorMessage,
    // error:err.stack
 })

}

module.exports=errorHandler