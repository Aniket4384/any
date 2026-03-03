// models/Company.js

const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["GSTIN", "CIN", "MSME", "PAN", "OTHER"],
    required: true
  },
  registrationNumber: {
    type: String,
    required: true
  }
});

const companySchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true
    },
    companyEmail: {
      type: String,
      required: true,
      unique: true
    },
    companyAddress: String,
    phone: String,

    registrations: [registrationSchema],  // 👈 Important
    createdAt:{
      type: Date,
      default: Date.now
    },
    logo:{
      type:String,
      default: ""
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Company", companySchema);