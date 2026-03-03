const express = require('express');
const app = express();
const cookieParser = require("cookie-parser")
const dotenv = require("dotenv");
dotenv.config()
const cors = require('cors');
const connectDB = require('./config/db')
console.log("ENV VALUE:", process.env.MONGO_URI);
const authRouter = require("./routes/auth");
const employRouter = require('./routes/employRoutes');
const authMiddleware = require('./middleware/authentication');
const User = require('./models/user');



app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);

app.use(express.json())
app.use(cookieParser());


app.use("/auth", authRouter)
app.use("/employ", employRouter)

app.get("/me",authMiddleware,async(req,res)=>{
  const user = await User.findById(req.user.id).populate("companyId")
  res.status(200).json({user})
})




 connectDB()
app.listen(3000,()=>{
    console.log("listening at 3000")
})