require("dotenv").config();
const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Verify email route
router.get("/:token", async (req, res) => {
  const { token } = req.params;

  try {
    const user = await User.findOne({ verificationToken: token });
    if (!user) return res.status(400).send("Invalid verification token");

    user.verified = true;
    user.verificationToken = undefined;
    await user.save();

    const redirectUrl = `${process.env.CLIENT_URL}:${process.env.CLIENT_PORT}/login`;

    res.send(
      `<h2>Email verified successfully!</h2>
      <p>Redirecting to login page.</p>
      <script>
      setTimeout(() => {
        window.location.href = "${redirectUrl}";
      }, 2000);
      </script>`
    );
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
