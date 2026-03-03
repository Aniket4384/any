const { ref, string } = require("joi")
const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required: true,
    },
    email:{
        type:String,
        required: true,
    },
    password:{
        type:String,
        required: true,
    },
    role:{
        type: String,
        enum: ["admin", "employee"],
        default: "employee"
    },
    companyId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company",
        required : true
    },
    employeeId: {
    type: String,
    default: "",
    trim: true
  },
  designation: {
    type: String,
    default: "",
    trim: true
  },
  department: {
    type: String,
    default: "",
    trim: true
  },
  dateOfBirth: {
    type: Date,
    default: null
  },
  
  // Identity Documents
  panNo: {
    type: String,
    default: "",
    trim: true,
    uppercase: true
  },
  aadhaarNo: {
    type: String,
    default: "",
    trim: true
  },
  
  // Bank Details
  bankName: {
    type: String,
    default: "",
    trim: true
  },
  accountNo: {
    type: String,
    default: "",
    trim: true
  },
  ifscCode: {
    type: String,
    default: "",
    trim: true,
    uppercase: true
  },
  
  // Salary & Earnings
  basicSalary: {
    type: Number,
    default: 0,
    min: 0
  },
  hra: {
    type: Number,
    default: 0,
    min: 0
  },
  incentive: {
    type: Number,
    default: 0,
    min: 0
  },
  
  // Deductions
  pf: {
    type: Number,
    default: 0,
    min: 0
  },
  esi: {
    type: Number,
    default: 0,
    min: 0
  },
  
  // Attendance & Payment
  workingDays: {
    type: Number,
    default: 0,
    min: 0
  },
  paidDays: {
    type: Number,
    default: 0,
    min: 0
  },
   image:{
      type:String,
      default: ""
    },
  modeOfPayment: {
    type: String,
    default: "",
    enum: ['', 'Bank Transfer', 'Cheque', 'Cash'],
    trim: true
  },
  // Metadata
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }

},{timestamps:true})

const User = mongoose.model("User",userSchema)

module.exports = User