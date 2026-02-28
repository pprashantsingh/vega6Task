const router = require('express').Router()
const {signUp, login, profileImg} = require('../controller/auth')
const multer = require("multer");
const middleware = require("../middleware/authMiddleware")

const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/signup", upload.single("profileImage"), signUp)
router.post("/login", login)
router.get("/loginUserImg",middleware,profileImg)

module.exports = router