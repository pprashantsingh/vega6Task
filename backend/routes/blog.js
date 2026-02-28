const router = require('express').Router()
const {addBlog, getAllBlog, EditBlog, deleteBlog, commentBlog, commentReplyBlog} = require('../controller/blog')
const multer = require("multer");
const middleware = require("../middleware/authMiddleware")

const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/addblog",middleware, upload.single("image"), addBlog)
router.get("/getAllBlog",middleware, getAllBlog)
router.put("/editblog/:id",middleware,upload.single("image"), EditBlog)
router.delete("/deleteBlog/:id",middleware, deleteBlog)
router.post("/commentBlog/:id",middleware, commentBlog)
router.post("/commentReplyBlog/:blogid/:commentId",middleware, commentReplyBlog)

module.exports = router