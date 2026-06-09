import jwt from "jsonwebtoken"

//doctor authentication middleware
export const authDoctor = async (req,res,next) =>{
    try {
        const {dtoken} = req.headers//dtoken - doctor token
        
        if(!dtoken){
            return res.json({success:false,message:"Not Authorized..!Log in Again"})
        }
        
        const tokenDecode = jwt.verify(dtoken,process.env.JWT_SECRET)
        
        req.docId = tokenDecode.id
        next()//if authenticated then we move to the controller function
        
    } catch (error) {
        console.log(error)
        return res.json({success:false,message:error.message})
    }
}