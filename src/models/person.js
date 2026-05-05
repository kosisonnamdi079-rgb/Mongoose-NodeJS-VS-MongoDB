// models/person.js
const mongoose = require('mongoose');

// Define schema for Person
const personSchema = new mongoose.Schema({
  name: { type: String, required: true }, // required string
  age: Number,                            // optional number
  favoriteFoods: [String]                 // array of strings
});

// Export model
module.exports = mongoose.model('Person', personSchema);
