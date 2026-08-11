const articleModel = require("../models/article.model.js");

const postArticle = async (req, res, next)=>{
    try{
        const {title, content, author, comment, summary} = req.body;
        const newArticle = new articleModel(
            {
                title, 
                content, 
                author:req.user.userId, 
                comment,
                summary
            });
        await newArticle.save();

        return res.status(201).json({
            message: "Article created",
            data: newArticle
        });

    }catch(error){
        console.error(error);
        next(error);
    }
}

const getAllArticle = async (req, res, next)=>{

    const {limit=10, page=1} = req.query;
    const skip = (page -1) * limit;
    try{
        console.log(req.user);
        const articles = await articleModel.find({}).populate("author", "name _id email")
        //.sort({createdAt: -1})
        //.limit(limit)
        //.skip(skip);

        return res.status(200).json({
            message: 'articles fetched',
            data: articles,
        });

    }catch(error){
        console.error(error);
        next(error);
    }
};

const searchArticles = async (req, res, next) => {
  try {
    const keyword = req.query.q;   

    if (!keyword) {
      return res.status(400).json({ message: 'Missing search keyword (use ?q=...)' });
    }

    // Perform the text search
    const articles = await articleModel.find({ $text: { $search: keyword } });

    res.status(200).json(articles);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

const getArticleById = async (req, res, next)=>{
    try{

        const article = await articleModel.findById(req.params.id);
        if(!article){
            return res.status(404).json({
                message: `article with id: ${req.params.id} not found`
            });
        }

        return res.status(200).json({
            message: "article found",
            data: article
        })

    }catch(error){
        console.error(error);
        next(error);
    }
};

const updateArticleById = async (req, res, next)=>{
    try{

        const theArticle = await articleModel.findById(req.params.id)

        if ( req.user.userId.toString() !== theArticle.author.toString() )
            return res.status(401).json({message: "user is only authorized to edit their posts"});

        const updatedArticle = await articleModel.findByIdAndUpdate(

            req.params.id, 
             value,
            {new: true, runValidators: true}

        );

        if(!updatedArticle){
            return res.status(404).json({
                message:`article with the id: ${req.params.id} not found. no changes made`
            })
        }

        return res.status(200).json({
            message: "article updated/changed succesfully",
            data: updatedArticle
        });

    }catch(error){
        console.error(error);
        next(error);
    }
}

const deleteArticleById = async (req, res, next)=>{
    try{
        const theArticle = await articleModel.findById(req.params.id);

        if ( req.user.userId.toString() !== theArticle.author.toString() )
            return res.status(401).json({message: "user is only authorized to delete only their posts"});

        const article = await articleModel.findByIdAndDelete(req.params.id);
        
        if(!article){
            return res.status(400).json({
                message: "article not found"
            });
        }

        return res.status(204).json({
            message: "article deleted successfully"
        });

    }catch(error){
        console.error(error);
        next(error);
    }
}

module.exports = {
    postArticle,
    getAllArticle,
    getArticleById,
    updateArticleById,
    deleteArticleById,
    searchArticles,
};