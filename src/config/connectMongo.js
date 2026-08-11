const mongoose = require("mongoose");
const {checkENV} = require("./checkENV");



const connectDB = async ()=>{
    try{
        if (!checkENV(['PORT', 'MONGODB_URI', 'JWT_SECRET'])){
        console.log("missing a required environment variable(s)");
        process.exit(1);
    }
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("mongoDB connected SUCCESSFULLY!!");
    } catch(err){
        console.error (" An error occured while trying to connect to mongoDB", err);
        process.exit(1);
    }
};

module.exports = connectDB;