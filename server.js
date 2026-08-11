require("dotenv").config();

const app = require("./src/app.js");
const {checkENV} = require("./src/config/checkENV.js");

const connectDB = require("./src/config/connectMongo.js");

const PORT = process.env.PORT || 5000;


app.listen(PORT, async ()=>{
    // if (!checkENV(['PORT', 'MONGODB_URI', 'JWT_SECRET'])){
    //     console.log("missing a required environment variable(s)");
    //     process.exit(1);
    // }
    await connectDB();
    console.log(`server is started and running on PORT ${PORT}`);
});