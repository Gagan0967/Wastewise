const express = require("express");
const { 
  createPickup, 
  getUserPickups, 
  getCollectorPickups, 
  updatePickupStatus,
  getPricing
} = require("../controllers/pickupController");
const { protect, authorize } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/create", protect, authorize("user"), createPickup);
router.get("/user", protect, authorize("user"), getUserPickups);
router.get("/collector", protect, authorize("collector"), getCollectorPickups);
router.put("/:id/update", protect, updatePickupStatus);
router.get("/pricing", protect, getPricing);

module.exports = router;
