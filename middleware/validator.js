const { body } = require("express-validator")
let validator = [
    body("name").notEmpty().withMessage("name should not be empty").isLength({ min: 3, max: 50 }).isAlpha().withMessage("name must contain only letters"), body("email").notEmpty().withMessage("email should not be emplty").isEmail().withMessage("please fill a valid email"), body("password").isStrongPassword().withMessage("password should be a strong password")
]

module.exports=validator;