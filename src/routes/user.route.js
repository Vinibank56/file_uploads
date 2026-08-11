const express = require ("express");
const { registerUser, loginUser } = require("../controllers/user.controller");
const {validateLogin, validateRegister} = require('../validations/user.validations.js');

const router = express.Router();

const upload = require("../middlewares/upload.js");

router.post("/upload", upload.single("image"), (req,res)=>{

    const fileUrl = req.file.path
    const fileName = req.file.filename

    console.log(fileName);

    console.log(fileUrl);

    res.send("hello, from upload");
});

router.post("/sign-up",validateRegister, registerUser);

router.post("/login",validateLogin, loginUser);

module.exports =router;