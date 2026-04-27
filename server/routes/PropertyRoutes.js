const express = require("express");
const router = express.Router();
const {
  createProperty,
  updateProperty,
  deleteProperty,
  searchProperties,
} = require("../controller/PropertyController");
const authenticate = require("../middleware/authenticate");

//seller routes
router.post("/properties", authenticate, createProperty);
router.put("/properties/:id", authenticate, updateProperty);
router.delete("/properties/:id", authenticate, deleteProperty);

// public search
router.get("/properties/search", searchProperties);

module.exports = router;
