require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Recipe API is running");
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Recipe Schema
const recipeSchema = new mongoose.Schema({
  title: String,
  ingredients: [String],
  steps: [String],
});

const Recipe = mongoose.model("Recipe", recipeSchema);

// Routes
const recipeRoutes = require("./routes/recipes")(Recipe);
app.use("/recipes", recipeRoutes);

// PORT FIX
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
