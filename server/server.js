import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";
import adminRouter from "./routes/adminRoutes.js";
import doctorRouter from "./routes/doctorRoutes.js";
import userRouter from "./routes/userRoutes.js";

//add config

const app = express();
const port = process.env.PORT || 4000;

//middlewares
app.use(cors());
app.use(express.json());

//connect database
await connectDB()

//api endpoint
app.get("/", (req, res) => res.send("Api Working Well"));
app.use('/api/admin',adminRouter)
app.use('/api/doctor',doctorRouter)
app.use('/api/user',userRouter)
app.use('/images',express.static("uploads"))

app.listen(port, () => {
  console.log(`Server Running On http://localhost:${port}`);
});
