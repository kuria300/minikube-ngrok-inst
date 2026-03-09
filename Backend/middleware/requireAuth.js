const jwt= require('jsonwebtoken')


const verifyToken= async(req,res, next)=>{

    const token= req.cookies?.access_token

    if(!token) return res.status(401).json({error: 'Unauthorized'})

    try{
        const decoded= jwt.verify(token, process.env.MY_SECRET)

        req.user=decoded
        next()

    }catch(err){
        res.status(401).json({error: 'Invalid Token'})
    }


}

module.exports= verifyToken


//when not using cookie and just passing token to clirnt side then passing back to verify a protected route

//  const authHeader= req.headers['authorization']

//     if(!authHeader || !authHeader.startsWith('Bearer')){
//         res.status(401).json({
//             error : 'No Token provided'
//         })
//     }

//     const token = authHeader.split(' ')[1]

//     try{
    
//     const decode= jwt.verify(token, process.env.MY_SECRET)

//     req.user=decode
//     next()
//     }catch(error){

//         res.status(403).json({
//             error : 'invalid token'
//         })
//     }