const express = require("express");
const router = express.Router();
const { sendMessage, getMessages } = require("../controller/MessageController");
const authenticate = require("../middleware/authenticate");

// Send a message
router.post("/", authenticate, sendMessage);
// Get messages for the authenticated user
router.get("/", authenticate, getMessages);

module.exports = router;
