const Pickup = require("../models/Pickup");
const Collector = require("../models/Collector");

exports.createPickup = async (req, res) => {
  const { wasteType, weight, scheduledDate, address, phone, note, price } = req.body;
  try {
    const pickup = await Pickup.create({
      userId: req.user.id,
      wasteType,
      weight,
      scheduledDate,
      address,
      phone,
      note,
      price,
      status: "pending"
    });
    res.status(201).json(pickup);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getUserPickups = async (req, res) => {
  try {
    const pickups = await Pickup.find({ userId: req.user.id }).sort("-createdAt");
    res.json(pickups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCollectorPickups = async (req, res) => {
  try {
    // For now, collectors can see all pending pickups in their area if we had area logic, 
    // but simplified: show all pending and those assigned to them.
    const pickups = await Pickup.find({
      $or: [
        { status: "pending" },
        { collectorId: req.user.id }
      ]
    }).sort("-createdAt").populate("userId", "name phone");
    res.json(pickups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePickupStatus = async (req, res) => {
  const { status } = req.body;
  try {
    const pickup = await Pickup.findById(req.params.id);
    if (!pickup) return res.status(404).json({ message: "Pickup not found" });

    // Assign collector if they are accepting
    if (status === "accepted" && !pickup.collectorId) {
      pickup.collectorId = req.user.id;
    }

    pickup.status = status;
    await pickup.save();
    res.json(pickup);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPricing = async (req, res) => {
  try {
    // Return base pricing or first collector's pricing
    const collector = await Collector.findOne();
    if (collector) {
      res.json(collector.pricing);
    } else {
      res.json({ plastic: 10, paper: 5, metal: 20, glass: 2 });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
