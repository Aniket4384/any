const User = require("../models/user")
const bcrypt = require("bcrypt")

const createEmploy = async(req,res)=>{
    try {
        console.log(req.user.companyId)
        if(req.user.role!=="admin"){
            return res.status(403).json({
                message: "Access denied.Admins only"
            })
        }
        console.log(req.body)
        console.log(req.file)
        let password;
        const{name,email,employeeId,designation,department,dateOfBirth,panNo,aadhaarNo,accountNo,ifscCode,basicSalary,hra,incentive,pf,esi,workingDays,paidDays,modeofPayment,bankName}= req.body;
        password = ifscCode
        const image = req.file ? req.file.path : "";
        console.log(image)
        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(400).json({
                message: "employee already exist"
            })
        }

        const hashedPassword = await bcrypt.hash(password,10)
        const employee = await User.create({
            name,
            email,
            password: hashedPassword,
            role:"employee",
            companyId: req.user.companyId,
            employeeId,
            designation,
            department,
            dateOfBirth: req.body.dateOfBirth ? new Date(req.body.dateOfBirth) : null,
            panNo,
            aadhaarNo,
            accountNo,
            ifscCode,
            basicSalary,
            hra,
            incentive,
            pf,
            esi,workingDays,paidDays,modeofPayment,
            image,
            bankName
        })

        res.status(201).json({
            message: "Employee created successfully",
            employee
        })

    } catch (error) {
        console.error("ERROR IN CREATE EMPLOY:", error);
        res.status(500).json({
            message: "create employ error",
            error: error.message
        })
    }

}

const getEmploy = async(req,res)=>{
    try {
        const companyId = req.user.companyId;
        const employees = await User.find({companyId,role:"employee"}).select("-password")

        res.status(200).json({
            success:true,
            employees
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message: "get employ error",
            error: error.message
        })
        
    }

}

const editEmploy = async(req,res)=>{
    try {
        const employId = req.params.id;
        delete req.body.role
        delete req.body.companyId

        const{password,...rest} = req.body
        if(password){
            const hashedPassword = await bcrypt.hash(password,10)
            rest.password = hashedPassword
        }

        const updatedEmploy = await User.findByIdAndUpdate({
            _id:employId,
            companyId: req.user.companyId,
            role: "employee"
        },rest,{new:true})

        if(!updatedEmploy){
            return res.status(404).json({
                message: "employ not found"
            })
        }

        res.status(200).json({
            message: "employ updated sucessfully",
            updatedEmploy
        })

    } catch (error) {
        res.status(500).json({
            message: "edit employ error",
            error: error.message
        })
    }

}

const deleteEmploy = async(req,res)=>{
   try {
     const employId = req.params.id;
      const deletedEmploy = await User.findByIdAndDelete({
            _id:employId,
            companyId: req.user.companyId,
            role: "employee"
      })

      if(!deletedEmploy){
        return res.status(404).json({
            message: "employ not found"
        })
      }

      res.status(200).json({
        success:true,
        message: 'employ deleted successfully'
      })

   } catch (error) {
       res.status(500).json({
        message: "delete employ error",
        error : error.message
       })
    
   }

}

module.exports = {createEmploy,getEmploy,editEmploy,deleteEmploy}