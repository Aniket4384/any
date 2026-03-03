const express = require("express")
const authRouter = express.Router();
const upload = require("../middleware/multer")
const {register,login} = require("../controllers/userAuth");
const { registerValidator, loginValidation } = require("../middleware/validator");


authRouter.post("/register" ,registerValidator,upload.single("logo"),register)
authRouter.post("/login" ,loginValidation,login)


module.exports = authRouter