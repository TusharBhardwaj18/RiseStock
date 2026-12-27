const router = require("express").Router();
const { Signup, Login, Logout } = require("../controllers/AuthController");
const { verifyUser } = require("../middleware/AuthMiddleware");

router.post("/signup", Signup);
router.post("/login", Login);
router.post("/logout", Logout);
router.get("/verify", verifyUser, (req, res) => {
  res.json({ status: true, user: req.user });
});

module.exports = router;