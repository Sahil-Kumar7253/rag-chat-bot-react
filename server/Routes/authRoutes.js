const express = require("express");
const router = express.Router();
const {registerController, loginController} = require("../Controllers/authcontroller");

router.post("/register", registerController);
router.post("/login", loginController);

module.exports = router;