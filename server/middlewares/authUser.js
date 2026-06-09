import jwt from "jsonwebtoken"

//user authentication middleware
export const authUser = async (req,res,next) =>{
    try {
        const {token} = req.headers//token - user token
        
        if(!token){
            return res.json({success:false,message:"Not Authorized..!Log in Again"})
        }
        
        const tokenDecode = jwt.verify(token,process.env.JWT_SECRET)
        
        req.userId = tokenDecode.id
        next()//if authenticated then we move to the controller function
        
    } catch (error) {
        console.log(error)
        return res.json({success:false,message:error.message})
    }
}