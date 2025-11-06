const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  email: { type: String, unique: true },
  passwordHash: String,
  fullName: String,
  role: { type: String, enum: ["patient","provider","admin","lab","insurer"], default: "patient" },
  organizationId: { type: String, default: null },
  ethAddress: { type: String, default: null }, // optional wallet
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", UserSchema);
