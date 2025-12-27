const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema(
  {
    skuId: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    reorderLevel: {
      type: Number,
      default: 0,
    },
    lastSoldAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true, 
  }
);

module.exports = mongoose.model("Inventory", inventorySchema);
