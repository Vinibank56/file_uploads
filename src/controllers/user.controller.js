const UserModel = require("../models/user.model.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const {hashPassword} =require("../utils/bcrypt.js")

const registerUser = async (req, res, next) => {
    try{
        const { email, password, name} = req.body;

        const existing = UserModel.findOne({email:email});
       
        // if (existing){
        //     return res.status(400).json({message:"user already exist"})
        // }

       const hashed = await hashPassword(password);

        const user = new UserModel({
            email: email,
            password: hashed,
            name:name
        });

        await user.save();

        return res.status(200).json({message: "user registered successfully"});
        }catch(err){
            next (err);
        }
};


const loginUser = async (req, res, next) => {

    try{
        const {email, password}= req.body;
    
        const user = await UserModel.findOne({email:email});

        if(!user){
        return res.status(404).json({message:"user does not exist"});
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            throw new Error("invalid credential");
        }

        const token = jwt.sign(
            {
                userId: user.id,
                name: user.name,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '7d'
            }
        );

        const resUser = {
            id: user._id,
            name: user.name,
            email: user.email
        };

        return res.status(200).json({message: "logged in", user: resUser, token});

    }catch(err){
        next(err);
    }

};

module.exports = {registerUser, loginUser};