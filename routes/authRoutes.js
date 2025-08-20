const express = require("express");
const {newUser,loginUser} = require("../controllers/authController");

const router = express.Router();

router.post("/newUser", newUser);
router.post("/loginUser", loginUser);

module.exports = router;