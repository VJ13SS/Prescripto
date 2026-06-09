import validator from "validator";
import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import upload from "../middlewares/multer.js";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";

//API to register user
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !password || !email) {
      return res.json({ success: false, message: "Missing Details" });
    }
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Email Invalid" });
    }
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Password should be of minimum 8 characters",
      });
    }

    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User Already Exists" });
    }

    //hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userData = {
      name,
      email,
      password: hashedPassword,
    };

    const newUser = new userModel(userData);
    const user = await newUser.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    return res.json({ success: true, token });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

//API for user login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User dosent Exists" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid Password" });
    }
    const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    return res.json({ success: true, token });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

//API to get user Profile data
const getProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const userData = await userModel.findById(userId).select("-password");
    return res.json({ success: true, userData });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

//API to update user profile
const updateProfile = async (req, res) => {
  try {
    const { name, phone, address, dob, gender } = req.body;
    const userId = req.userId;
    const imageFile = req.file ? `${req.file.filename}`:"";

    if (!name || !phone || !dob || !gender) {
      return res.json({ success: false, message: "Data Missing" });
    }

    await userModel.findByIdAndUpdate(userId, {
      name,
      phone,
      address: JSON.parse(address),
      dob,
      gender,
    });

    if (imageFile) {
      await userModel.findByIdAndUpdate(userId, { image: imageFile });
    }

    return res.json({ success: true, message: "Profile updated successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

//API to book appointments
const bookAppointments = async (req, res) => {
  try {
    const userId = req.userId;
    const { docId, slotDate, slotTime } = req.body;

    const docData = await doctorModel.findById(docId).select("-password");

    if (!docData.available) {
      return res.json({ success: false, message: "Doctor not available" });
    }
    let slots_booked = docData.slots_booked;

    //checking for slots availability
    if (slots_booked[slotDate]) {
      if (slots_booked[slotDate].includes(slotTime)) {
        return res.json({ success: false, message: "Slot not available" });
      } else {
        slots_booked[slotDate].push(slotTime);
      }
    } else {
      slots_booked[slotDate] = [];
      slots_booked[slotDate].push(slotTime);
    }

    const userData = await userModel.findById(userId).select("-password");
    delete docData.slots_booked; //delete the old data to add the new data

    const appointmentData = {
      userId,
      docId,
      userData,
      docData,
      amount: docData.fees,
      slotTime,
      slotDate,
      date: Date.now(),
    };

    const newAppointment = new appointmentModel(appointmentData);
    await newAppointment.save();

    //save new slots data in doctors data
    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    return res.json({ success: true, message: "Appointment Booked" });
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
};

//API to get user appointments for frontend my-appointments page
const listAppointments = async (req, res) => {
  try {
    const  userId  = req.userId;
    const appointments = await appointmentModel.find({ userId });
    
    return res.json({success:true,appointments})
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
};

//API to cancel appointment
const cancelAppointment = async (req,res) => {
  try {
    const userId = req.userId
    const {appointmentId} = req.body

    const appointmentData = await appointmentModel.findById(appointmentId)

    //verify appointment user
    if(appointmentData.userId != userId){
      return res.json({ success: false, message:"Unauthorized action"  });
    }
    await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})

    //releasing doctors slot
    const {docId,slotDate,slotTime} = appointmentData
    const doctorData = await doctorModel.findById(docId)
    let slots_booked = doctorData.slots_booked
    
    slots_booked[slotDate] = slots_booked[slotDate].filter(e => e != slotTime)
    await doctorModel.findByIdAndUpdate(docId,{slots_booked})

    return res.json({success:true,message:'Appointment Cancelled'})

  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
}

const payAppointmentFees = async (req,res) => {
  try {
    const userId = req.userId
    const {appointmentId} = req.body

    const appointmentData = await appointmentModel.findById(appointmentId)

    //verify appointment user
    if(appointmentData.userId != userId){
      return res.json({ success: false, message:"Unauthorized action"  });
    }
    await appointmentModel.findByIdAndUpdate(appointmentId,{payment:true})

    return res.json({success:true,message:'Payment Completed'})
  } catch (error) {
    console.log(error.message);
    return res.json({ success: false, message: error.message });
  }
}

export { registerUser, loginUser, getProfile, updateProfile, bookAppointments,listAppointments,cancelAppointment,payAppointmentFees };
