const Joi = require("joi");

const registerUserSchema = Joi.object({
        name: Joi.string().min(2).required(),
        email: Joi.string().email().required(),
        password: Joi.string().required()
});

const validateRegister = (req, res, next) => {

    const {error, value} = registerUserSchema.validate(req.body);
        console.log(value);
    if (error){
       return res.status(400).json(
        {
        error: error.details[0].message
        });
    }
    console.log("no error on validateUserReg");
    next();
}   

const loginUserSchema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    });

const validateLogin = (req, res, next) => {

    const {error, value} = loginUserSchema.validate(req.body);
        console.log(value);
    if (error){
       return res.status(400).json(
        {
        error: error.details[0].message
        });
    }
    console.log("no error on validateUserLogin");
    next();
}  

module.exports = {validateRegister, validateLogin};