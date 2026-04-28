const mongoose = require("mongoose");

const scanSchema = new mongoose.Schema(
  {
    user: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true,
},
    target: {
      type: String,
      required: true,
    },
    status: Number,
    score: Number,
    findings: Array,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Scan", scanSchema);