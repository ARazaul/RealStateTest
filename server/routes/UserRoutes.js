const express = require("express");
const router = express.Router();

const { register, login } = require("../controller/UserController");

const UserValidation = require("../validation/UserValidation");

router.post("/register", UserValidation, register);
router.post("/login", login);
module.exports = router;
