import express from "express"
import { bookAppointments, cancelAppointment, getProfile, listAppointments, loginUser, payAppointmentFees, registerUser, updateProfile } from "../controllers/userController.js"
import { authUser } from "../middlewares/authUser.js"
import upload from "../middlewares/multer.js"

const userRouter = express.Router()

userRouter.post("/register",registerUser)
userRouter.post("/login",loginUser)
userRouter.get("/get-profile",authUser,getProfile)
userRouter.post("/update-profile",authUser,upload.single('image'),updateProfile)
userRouter.post('/book-appointment',authUser,bookAppointments)
userRouter.get('/list-appointments',authUser,listAppointments)
userRouter.post('/cancel-appointment',authUser,cancelAppointment)
userRouter.post('/pay-appointment-fees',authUser,payAppointmentFees)

export default userRouter