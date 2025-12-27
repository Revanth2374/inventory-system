const express = require("express");
const Inventory = require("../models/Inventory");
const Sale = require("../models/Sale");

const router = express.Router();

/**
 * POST /sales
 * Records a sale and deducts inventory
 */
router.post("/", async (req, res) => {
  try {
    const { skuId, quantitySold } = req.body;

    // Validation
    if (!skuId || !quantitySold || quantitySold <= 0) {
      return res.status(400).json({
        message: "skuId and valid quantitySold are required",
      });
    }

    // Find inventory item
    const inventoryItem = await Inventory.findOne({ skuId });

    if (!inventoryItem) {
      return res.status(404).json({
        message: "SKU not found",
      });
    }

    // Stock availability check
    if (inventoryItem.quantity < quantitySold) {
      return res.status(400).json({
        message: "Insufficient stock",
      });
    }

    // ✅ Deduct stock
    inventoryItem.quantity -= quantitySold;

    // ✅ Update last sold date
    inventoryItem.lastSoldAt = new Date();

    await inventoryItem.save();

    // ✅ Store sales history (ONCE)
    await Sale.create({
      skuId: inventoryItem.skuId,
      itemId: inventoryItem._id,
      quantitySold,
    });

    return res.status(201).json({
      message: "Sale recorded successfully",
      remainingStock: inventoryItem.quantity,
    });
  } catch (error) {
    console.error("Sales error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

/**
 * GET /sales/history
 * Fetch recent sales
 */
router.get("/history", async (req, res) => {
  try {
    const sales = await Sale.find()
      .sort({ soldAt: -1 })
      .limit(20);

    res.json(sales);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch sales history",
    });
  }
});

module.exports = router;