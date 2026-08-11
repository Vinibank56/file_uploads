const Joi = require("joi");

const createArticleSchema = Joi.object({
        title: Joi.string().min(5).required(),
        content: Joi.string().min(20).required(),
        //author: Joi.string().optional().default("Guest"),
        comment: Joi.string().optional().default(""),
        summary: Joi.string().optional().default(""),
});

const validatePostArticle = (req, res, next) => {

    const {error, value} = createArticleSchema.validate(req.body);
        console.log(value);
    if (error){
       return res.status(400).json(
        {
        error: error.details[0].message,
        });
    }
    console.log("no error on validatePost");
    next();
}    


const updateArticleSchema = Joi.object({
        title: Joi.string().min(5).optional(),
        content: Joi.string().min(20).optional(),
       // author: Joi.string().optional().default("Guest"),
        comment: Joi.string(),
        summary: Joi.string(),
    }).min(1);

const validateUpdateArticle = (req, res, next) => {    

    const {error, value} = updateArticleSchema.validate(req.body);
    console.log(value);

    if(error){
        console.log(error)
       return res.status(400).json(
        {
        error: error.details[0].message,
        });
    }
    console.log("no error on validateUpdate");
    next();
}

module.exports = {validatePostArticle, validateUpdateArticle};