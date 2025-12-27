const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema(
  {
    skuId: {
      type: String,
      required: true,
    },
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Inventory",
      required: true,
    },
    quantitySold: {
      type: Number,
      required: true,
    },
    soldAt: {
      type: Date,
      default: Date.now, // ✅ DATE WHEN SOLD
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Sale", saleSchema);