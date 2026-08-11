const UserModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

const requireAuth = async (req,res,next) => {
    const authHeader = req.header('Authorization');

        if (!authHeader || !authHeader.startsWith('Bearer '))
        return res.status(401).json({ error: "access denied - no token"});

        const token =authHeader.replace('Bearer ', '');

        try{
            const payload = jwt.verify(token, process.env.JWT_SECRET);

            const user = await UserModel.findById(payload.userId);

            if(!user) return res.status(404).json({message: "user not found"});
            req.user = payload;
            next();
        }catch(err){
            res.status(401).json({ error: "invalid or expired token"});
            next(err);
        }
    
};

module.exports = requireAuth;