const express = require("express");
const { getallBlog, createBlog, getBlog } = require("../controller/blogCntrl");
const router = express.Router();

router.post("/", createBlog);
router.get("/all-blog", getallBlog);

router.get("/single-blog", getBlog);

module.exports = router;
