const express = require("express");
const dbConnect = require("./config/dbConnect");

const blogRouter = require("./routing/blog");
const { notFound, errorHandler } = require("./midddlewares/errrorHandler");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const cors = require("cors");
const app = express();

require("dotenv").config();

const PORTS = process.env.PORTES || 3000;
dbConnect();
app.use(cors());
app.use(morgan("dev"));
app.use(bodyParser.json()); // Use built-in middleware

app.use(bodyParser.urlencoded({ extended: false })); // Use built-
app.use(cookieParser());

app.use("/api/blog", blogRouter);

app.use(notFound);

app.use(errorHandler);

app.listen(PORTS, () => {
  console.log("Server running on port " + PORTS);
});
