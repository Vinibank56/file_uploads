
const { optional, required } = require("joi");
const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 5
    },

    content: {
        type: String,
        required: true,
        minLength: 20
    },

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    comment: {
        type: String,
        required: false,
        default: null
    },

    summary: {
        type: String,
        required:false,
        default: null
    },

    // file: {
    //     type: String,
    //     required: false,
    //     default: null,
    // },


}, {timestamps: true});

articleSchema.index({
    title: 'text',
    content: 'text',
    comment: 'text',
    summary: 'text'
});

const Article = mongoose.model("Article", articleSchema);

module.exports = Article;