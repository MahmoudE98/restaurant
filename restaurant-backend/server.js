require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const menuRoutes = require("./routes/menuRoutes"); // ← must import here
const orderRoutes = require("./routes/orderRoutes"); 

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/menu", menuRoutes); // ← now this works
app.use("/api/orders", orderRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
