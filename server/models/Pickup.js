const mongoose = require("mongoose");

const pickupSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  collectorId: { type: mongoose.Schema.Types.ObjectId, ref: "Collector" },
  wasteType: { type: String, required: true }, // plastic, paper, metal, glass, mixed
  weight: { type: Number, required: true }, // in kg
  price: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ["pending", "accepted", "collected", "completed", "cancelled"], 
    default: "pending" 
  },
  scheduledDate: { type: Date, required: true },
  address: { type: String, required: true },
  phone: { type: String, required: true },
  note: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Pickup", pickupSchema);
