const mongoose = require("mongoose");

const factSchema = new mongoose.Schema({
  key: String,
  value: String,
  confidence: { type: Number, default: 1 }
});

const userMemorySchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  facts: [factSchema],
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("UserMemory", userMemorySchema);
