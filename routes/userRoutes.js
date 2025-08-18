const express = require("express");
const router = express.Router();
const userController = require("../controllers/userControllers")
const authMiddleware = require("../middlewares/authMiddleware")

router.post("/register", userController.createUser);
router.post("/login", userController.loginUser)
router.patch("/update", authMiddleware, userController.updateUser)
router.delete("/delete", authMiddleware, userController.deleteUser)

module.exports = router;