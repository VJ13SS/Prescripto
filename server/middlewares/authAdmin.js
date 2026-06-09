import jwt from "jsonwebtoken"

//admin authentication middleware
export const authAdmin = async (req,res,next) =>{
    try {
        const {atoken} = req.headers//atoken - admin token
        
        if(!atoken){
            return res.json({success:false,message:"Not Authorized..!Log in Again"})
        }
        const tokenDecode = jwt.verify(atoken,process.env.JWT_SECRET)

        if(tokenDecode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
            return res.json({success:false,message:"Not Authorized..!Log in Again"})
        }

        next()//if authenticated then we move to the controller function
        
    } catch (error) {
        console.log(error)
        return res.json({success:false,message:error.message})
    }
}