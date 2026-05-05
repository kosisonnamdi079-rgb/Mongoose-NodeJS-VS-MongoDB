const express = require('express');
const router = express.Router();
const {
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  updatePersonFavoriteFoods,
  updateAgeByName,
  deletePersonById,
  deleteManyMarys,
  queryChainSearch
} = require('./personController');

// POST: Create multiple people
router.post('/multiple', async (req, res) => {
  try {
    const data = await createManyPeople();
    res.status(201).json({ message: "Multiple people created", data });
  } catch (err) {
    res.status(500).json({ error: "Failed to create people" });
  }
});

// GET: Find by name
router.get('/name/:name', async (req, res) => {
  try {
    const data = await findPeopleByName(req.params.name);
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET: Find by food
router.get('/food/:food', async (req, res) => {
  try {
    const data = await findOneByFood(req.params.food);
    data ? res.json(data) : res.status(404).json({ message: "No lover of this food found" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET: Complex search (Query chain)
router.get('/search/burritos', async (req, res) => {
  try {
    const data = await queryChainSearch();
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET: Find by ID
router.get('/:id', async (req, res) => {
  try {
    const data = await findPersonById(req.params.id);
    data ? res.json(data) : res.status(404).json({ message: "Person not found" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE: Delete all Marys
router.delete('/cleanup/marys', async (req, res) => {
  try {
    const data = await deleteManyMarys();
    data ? res.json(data) : res.status(500).json({ error: "Cleanup failed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE: Delete by ID
router.delete('/:id', async (req, res) => {
  try {
    const data = await deletePersonById(req.params.id);
    data ? res.json(data) : res.status(404).json({ message: "Could not delete: Person not found" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT: Update favorite foods (Classic)
router.put('/food/:id', async (req, res) => {
  try {
    const data = await updatePersonFavoriteFoods(req.params.id);
    data ? res.json(data) : res.status(404).json({ message: "Update failed: Person not found" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT: Update age by name (findOneAndUpdate)
router.put('/age/:name', async (req, res) => {
  try {
    const data = await updateAgeByName(req.params.name);
    data ? res.json(data) : res.status(404).json({ message: "Update failed: Name not found" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;