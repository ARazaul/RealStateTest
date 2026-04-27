const joi = require("joi");

const passwordPattern = new RegExp(
  "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-=[\\]{};'\":\\\\|,.<>/?]).{6,32}$"
);

const UserValidationSchema = joi.object({
  firstName: joi.string().required(),
  lastName: joi.string().required(),
  email: joi.string().email().required(),
  password: joi.string().pattern(passwordPattern).required().messages({
    "string.pattern.base":
      "Password must be 8-32 characters and include uppercase, lowercase, number and special character",
    "string.empty": "Password is required",
  }),
  confirmPassword: joi.any().valid(joi.ref("password")).required().messages({
    "any.only": "Passwords do not match",
    "any.required": "Confirm password is required",
  }),
  address: joi.string().required(),
  age: joi.number().min(18).required().messages({
    "number.min": "You must be at least 18 years old",
  }),
  gender: joi.string().valid("male", "female", "others").required(),
  phone: joi.string().required(),
  role: joi.string().valid("buyer", "seller").required(),
});

const validateUser = (req, res, next) => {
  const {
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
    address,
    age,
    gender,
    phone,
    role,
  } = req.body;

  const { error } = UserValidationSchema.validate({
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
    address,
    age,
    gender,
    phone,
    role,
  });

  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

module.exports = validateUser;
