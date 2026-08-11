const express = require("express");
const cors = require("cors");
const requestLogger = require("./middlewares/logger.js");
const errorHandler = require("./middlewares/errorHandler.js");
const articleRoute = require("./routes/article.routes.js");
const userRoute = require ("./routes/user.route.js");

const multer = require("multer");


const app = express();

app.use(express.json());
app.use(cors("*"));

app.use(requestLogger);

app.use("/api", articleRoute);
app.use("/auth", userRoute);

app.use(errorHandler);

module.exports = app