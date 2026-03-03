const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const Company = require("../models/company")
const registerSchema = require("../middleware/validator")
const dotenv = require("dotenv");
dotenv.config()


const register = async(req,res)=>{
    try {
    console.log(typeof(req.body.registrations))
    const {
      companyName,
      companyEmail,
      companyContact,
      companyAddress,
      registrations,
      adminName,
      adminEmail,
      password
    } = req.body;
    if (await User.findOne({ email: adminEmail }))
      return res.status(400).json({ message: "Admin email already exists" });

    if (await Company.findOne({ email: companyEmail }))
      return res.status(400).json({ message: "Company email already exists" });

  
    const hashedPassword = await bcrypt.hash(password, 10);

  
    const logoPath = req.file ? req.file.path : "";
    const company = await Company.create({
      companyName: companyName,
      companyEmail: companyEmail,
      phone: companyContact,
      companyAddress: companyAddress,
      logo: logoPath,
      registrations
    });

   
    const user = await User.create({
      name: adminName,
      email: adminEmail,
      password: hashedPassword,
      role: "admin", // hardcoded role
      companyId: company._id
    })

   
    res.status(201).json({
      message: "Admin registered successfully",
      company,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
}
const login = async (req, res) => {
  try {
    console.log("route hit")
    console.log(req.body)
    const { email, password } = req.body;
    const user = await User.findOne({ email }).populate("companyId");
    if (!user) {
     return res.status(404).json({
      success: false,
      message: 'User does not exist'
    });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "incorrect password", success:false });
    }
    const token = jwt.sign(
      { id: user._id, email, role:user.role },
      process.env.JWT_SECRET_KEY,
      { expiresIn: 60 * 60 }
    );
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      maxAge: 60 * 60 * 1000,
    });

    return res.status(200).json({
        message: "success",
        user
    });
  } catch (err) {
    console.log(err)
    return res.status(500).json(`login in error ${err}`);
  }
};


module.exports = {register,login}