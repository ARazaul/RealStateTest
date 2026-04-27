const Message = require("../models/Message");

// Send a message regarding a property
const sendMessage = async (req, res) => {
  try {
    const { receiver, property, content } = req.body;
    const message = new Message({
      sender: req.user.id,
      receiver,
      property,
      content,
    });
    await message.save();
    res.status(201).json({ message: "Message sent successfully", message });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getMessages = async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [{ sender: req.user.id }, { receiver: req.user.id }],
    })
      .populate("sender", "firstName lastName email")
      .populate("receiver", "firstName lastName email")
      .populate("property", "title location price")
      .sort({ createdAt: -1 });
    res.json({
      count: messages.length,
      messages,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
module.exports = {
  sendMessage,
  getMessages,
};
