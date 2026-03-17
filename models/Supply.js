const mongoose = require('mongoose');

const SupplySchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  quantity: { type: Number, default: 0 },
  category: { type: String, required: true },
  isHazardous: { type: Boolean, default: false }
});

const Supply = mongoose.model('Supply', SupplySchema);
module.exports = Supply;