require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

const corsOptions = {
  origin: `${process.env.CLIENT_URL}:${process.env.CLIENT_PORT}`,
  methods: "GET,PUT,POST,DELETE",
  allowedHeaders: "Content-Type,Authorization",
  credentials: true,
};

const server = express();
server.use(cors(corsOptions));

connectDB();

server.use(express.json());

server.use("/api/users", require("./routes/UserRoutes"));
server.use("/api/verify", require("./routes/verify"));
server.use(express.urlencoded({ extended: true }));
server.use("/api/properties", require("./routes/PropertyRoutes"));
server.use("/api/messages", require("./routes/MessageRoutes"));

server.listen(process.env.SERVER_PORT, () => {
  console.log(
    `Server is running at ${process.env.SERVER_URL}:${process.env.SERVER_PORT}`,
  );
});
