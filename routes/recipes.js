const express = require("express");

module.exports = function (Recipe) {
  const router = express.Router();

  // Create recipe (POST)
  router.post("/", async (req, res) => {
    try {
      const recipe = await Recipe.create(req.body);
      res.status(201).json(recipe);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get all recipes (GET)
  router.get("/", async (req, res) => {
    try {
      const recipes = await Recipe.find();
      res.json(recipes);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Update recipe (PUT)
  router.put("/:id", async (req, res) => {
    try {
      const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
      res.json(recipe);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Delete recipe (DELETE)
  router.delete("/:id", async (req, res) => {
    try {
      await Recipe.findByIdAndDelete(req.params.id);
      res.json({ message: "Recipe deleted" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
};
