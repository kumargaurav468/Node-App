const express = require("express");
const { PORT } = require("./config/env");
const authRoutes = require("./routes/route");
const app = express();
const connectDB = require("./config/db.js");

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
  });
});

connectDB.authenticate().then(() => {
  console.log("Database Connected Successfully");
});

app.use("/api/auth", authRoutes);

app.use((req, res) => {
  res.status(404).send("Route not found");
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
