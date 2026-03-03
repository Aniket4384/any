const Joi = require('joi');

const registerValidator = (req, res, next) => {
    let data = { ...req.body };

if (data.registrations && typeof data.registrations === "string") {
  data.registrations = JSON.parse(data.registrations);
}
  const schema = Joi.object({
     companyName: Joi.string().min(2).required(),
  companyEmail: Joi.string().email().required(),
  phone: Joi.string().required(),
  companyAddress: Joi.string().allow(""),
  logo: Joi.string().allow(""),
  registrations: Joi.array().items(
    Joi.object({
      type: Joi.string().required(),
       registrationNumber: Joi.string().required()
    })
  ).required(),
  adminName: Joi.string().min(2).required(),
  adminEmail: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("admin").required() // role is hardcoded to "admin"
  })

  let { error } = schema.validate(req.body); //return an object
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const loginValidation = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(4).max(100).required(),
  });

  const { error } = schema.validate(req.body); //return an object
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }

  next();
};

module.exports = { registerValidator, loginValidation };
