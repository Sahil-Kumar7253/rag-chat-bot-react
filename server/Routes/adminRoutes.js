const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { getAllUsers } = require("../Controllers/adminController");
const requireRole = require("../middleware/roleMiddleware");


console.log("--- Checking Imports for /admin/users route ---");
console.log("Is authMiddleware a function?", typeof authMiddleware);
console.log("Is requireRole a function?", typeof requireRole);
console.log("Is getAllUsers a function?", typeof getAllUsers);
console.log("----------------------------------------------");

router.get("/users", authMiddleware, requireRole(['admin']), getAllUsers);

module.exports = router;