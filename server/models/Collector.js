const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const collectorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "collector" },
  area: { type: String, required: true },
  phone: { type: String, required: true },
  pricing: {
    plastic: { type: Number, default: 10 },
    paper: { type: Number, default: 5 },
    metal: { type: Number, default: 20 },
    glass: { type: Number, default: 2 }
  }
}, { timestamps: true });

collectorSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
});

collectorSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("Collector", collectorSchema);
