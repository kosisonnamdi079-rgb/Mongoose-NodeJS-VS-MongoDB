const Person = require('../models/person');

// 5. Create many records at once
const createManyPeople = async () => {
  try {
    const arrayOfPeople = [
      { name: "Mary", age: 30, favoriteFoods: ["burritos", "salad"] },
      { name: "Peter", age: 22, favoriteFoods: ["hamburger", "fries"] },
      { name: "Lucy", age: 28, favoriteFoods: ["sushi", "ramen"] }
    ];

    const people = await Person.create(arrayOfPeople);
    console.log("✅ People created:", people);
    return people;
  } catch (err) {
    console.error("❌ Error creating people:", err);
  }
};

// 6. Find Documents
const findPeopleByName = async (personName = "Mary") => {
  try {
    const data = await Person.find({ name: personName });
    console.log(`✅ Found ${personName}s:`, data);
    return data;
  } catch (err) {
    console.error("❌ Error finding people:", err);
  }
};

const findOneByFood = async (food) => {
  try {
    const data = await Person.findOne({ favoriteFoods: food });
    console.log(`✅ Found ${food} lover:`, data);
    return data;
  } catch (err) {
    console.error("❌ Error finding food lover:", err);
  }
};

const findPersonById = async (personId) => {
  try {
    const data = await Person.findById(personId);
    console.log("✅ Found by ID:", data);
    return data;
  } catch (err) {
    console.error("❌ Error finding by ID:", err);
  }
};

// ✏️ 7. Classic Update (Find -> Edit -> Save)
const updatePersonFavoriteFoods = async (personId) => {
  try {
    const person = await Person.findById(personId);
    if (!person) return console.log("❌ Person not found");

    person.favoriteFoods.push("hamburger"); // add new food
    const updatedPerson = await person.save();
    console.log("✅ Updated person:", updatedPerson);
    return updatedPerson;
  } catch (err) {
    console.error("❌ Classic Update error:", err);
  }
};

// 🔄 8. Update with findOneAndUpdate
const updateAgeByName = async (personName) => {
  try {
    const updatedDoc = await Person.findOneAndUpdate(
      { name: personName }, // search by name
      { age: 20 },          // update age
      { new: true }         // return updated doc
    );
    console.log("✅ Updated age:", updatedDoc);
    return updatedDoc;
  } catch (err) {
    console.error("❌ Error updating age:", err);
  }
};

// 🗑️ 9. Delete Records
const deletePersonById = async (personId) => {
  try {
    const removedDoc = await Person.findByIdAndDelete(personId);
    console.log("✅ Removed person:", removedDoc);
    return removedDoc;
  } catch (err) {
    console.error("❌ Error deleting person:", err);
  }
};

const deleteManyMarys = async () => {
  try {
    const result = await Person.deleteMany({ name: "Mary" });
    console.log("✅ Removed Marys:", result);
    return result;
  } catch (err) {
    console.error("❌ Error removing Marys:", err);
  }
};

// 🔗 10. Chain Query Helpers
const queryChainSearch = async () => {
  try {
    const data = await Person.find({ favoriteFoods: "burritos" })
      .sort({ name: 1 })       // sort by name ascending
      .limit(2)                // limit to 2 results
      .select("-age")          // exclude age field
      .exec();
    console.log("✅ Burrito lovers:", data);
    return data;
  } catch (err) {
    console.error("❌ Error in query chain:", err);
  }
};

module.exports = {
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  updatePersonFavoriteFoods,
  updateAgeByName,
  deletePersonById,
  deleteManyMarys,
  queryChainSearch
};
