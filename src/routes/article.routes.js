const express = require ("express");
const router = express.Router();
const {postArticle, getAllArticle, getArticleById, updateArticleById, deleteArticleById, searchArticles } = require("../controllers/article.controller.js");
const requireAuth = require("../middlewares/requireAuth.js");
const { validatePostArticle, validateUpdateArticle } = require("../validations/article.validations.js");

router.use(requireAuth);

router.post("/articles",validatePostArticle, postArticle);

router.get("/articles", getAllArticle);

router.get("/articles/search", searchArticles);

router.get("/articles/:id", getArticleById);

router.patch("/articles/:id",validateUpdateArticle, updateArticleById);

router.delete("/articles/:id", deleteArticleById);

module.exports = router;