
const { connectDB } = require("./db/connection");


connectDB();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const locationRoutes = require("./routes/locationRoutes");
const errorHandler = require("./middlewares/errorHandler");

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/api/locations", locationRoutes);

app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
