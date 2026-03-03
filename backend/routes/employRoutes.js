const express = require('express')
const employRouter = express.Router()
const authentication = require("../middleware/authentication")
const { createEmploy, getEmploy, editEmploy, deleteEmploy } = require('../controllers/employ')
const upload = require('../middleware/multer')

employRouter.post("/createEmploy",authentication,upload.single("image") ,createEmploy)
employRouter.get("/getEmploy", authentication, getEmploy)
employRouter.patch("/editEmploy/:id", authentication, editEmploy)
employRouter.delete("/deleteEmploy/:id", authentication, deleteEmploy)


module.exports = employRouter
