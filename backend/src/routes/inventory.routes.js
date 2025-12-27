const express = require("express");
const router = express.Router();
const Inventory = require("../models/Inventory");
const auth = require("../middleware/auth");

/**
 * =========================
 * GET INVENTORY (PUBLIC / ANY LOGGED USER)
 * =========================
 * GET /inventory
 */
router.get("/", async (req, res) => {
  try {
    const items = await Inventory.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch inventory" });
  }
});

/**
 * =========================
 * ADD INVENTORY (ADMIN ONLY)
 * =========================
 * POST /inventory
 */
router.post("/", auth(["admin"]), async (req, res) => {
  try {
    const { skuId, name, quantity, reorderLevel } = req.body;

    if (!skuId || !name) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const existing = await Inventory.findOne({ skuId });
    if (existing) {
      return res.status(400).json({ message: "SKU already exists" });
    }

    const item = await Inventory.create({
      skuId,
      name,
      quantity,
      reorderLevel,
    });

    res.json(item);
  } catch (err) {
    res.status(500).json({ message: "Failed to add inventory item" });
  }
});

/**
 * =========================
 * UPDATE INVENTORY (ADMIN ONLY)
 * =========================
 * PUT /inventory/:id
 */
router.put("/:id", auth(["admin"]), async (req, res) => {
  try {
    const updated = await Inventory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Failed to update inventory item" });
  }
});

/**
 * =========================
 * DELETE INVENTORY (ADMIN ONLY)
 * =========================
 * DELETE /inventory/:id
 */
router.delete("/:id", auth(["admin"]), async (req, res) => {
  try {
    const deleted = await Inventory.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json({ message: "Item deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete inventory item" });
  }
});

module.exports = router;