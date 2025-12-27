const express = require("express");
const Inventory = require("../models/Inventory");

const router = express.Router();

/**
 * GET /analytics/dead-stock
 * Items not sold in last X days
 */
router.get("/dead-stock", async (req, res) => {
  const sixtyDaysAgo = new Date();
  sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);

  const deadStock = await Inventory.find({
    quantity: { $gt: 0 },
    $or: [
      { lastSoldAt: { $lte: sixtyDaysAgo } },
      { lastSoldAt: null, createdAt: { $lte: sixtyDaysAgo } },
    ],
  });

  res.json({ data: deadStock });
});


/**
 * GET /analytics/low-stock
 * Items below reorder level
 */
router.get("/low-stock", async (req, res) => {
  try {
    const lowStock = await Inventory.find({
      $expr: { $lt: ["$quantity", "$reorderLevel"] }
    });

    res.json({
      count: lowStock.length,
      data: lowStock
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * GET /analytics/reorder
 * Simple reorder recommendation
 */
router.get("/reorder", async (req, res) => {
  try {
    const inventory = await Inventory.find();

    const reorderList = inventory
      .filter(item => item.quantity < item.reorderLevel)
      .map(item => ({
        skuId: item.skuId,
        name: item.name,
        currentStock: item.quantity,
        reorderLevel: item.reorderLevel,
        suggestedOrderQty: item.reorderLevel * 2 // simple logic
      }));

    res.json({
      count: reorderList.length,
      data: reorderList
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;