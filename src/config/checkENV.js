
    const checkENV = (env_)=>{
    return env_.every(key => {
        const val = process.env[key];
        return val && val.trim() !== '';
    });
};

module.exports = {checkENV};