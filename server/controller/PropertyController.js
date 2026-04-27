const Property = require("../models/property");

// Create a new property
const createProperty = async (req, res) => {
  try {
    const property = new Property({
      ...req.body,
      seller: req.user.id,
    });
    await property.save();
    res
      .status(201)
      .json({ message: "Property created successfully", property });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update an existing property
const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    if (property.seller.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    Object.assign(property, req.body);
    await property.save();
    res.json({ message: "Property updated successfully", property });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Delete a property
const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    if (property.seller.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    await property.remove();
    res.json({ message: "Property deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Search and filter property
const searchProperties = async (req, res) => {
  try {
    const { name, location, type, minPrice, maxPrice, area } = req.query;

    const query = {};
    if (name) {
      query.title = { $regex: name, $options: "i" };
    }
    if (location) {
      query.location = { $regex: location, $options: "i" };
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (type) {
      query.type = type;
    }
    if (area) {
      query.size = { $gte: Number(area) };
    }
    const properties = await Property.find(query);
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createProperty,
  updateProperty,
  deleteProperty,
  searchProperties,
};
