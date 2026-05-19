const User = require("../models/User");
const Collector = require("../models/Collector");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || "secret_key", { expiresIn: "30d" });
};

exports.register = async (req, res) => {
  const { name, email, password, role, address, phone, area } = req.body;
  try {
    let user;
    if (role === "collector") {
      user = await Collector.create({ name, email, password, role, area, phone });
    } else {
      user = await User.create({ name, email, password, role, address, phone });
    }

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role),
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  const { email, password, role } = req.body;
  try {
    const Model = role === "collector" ? Collector : User;
    const user = await Model.findOne({ email });

    if (user && (await user.comparePassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const Model = req.user.role === "collector" ? Collector : User;
    const user = await Model.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
