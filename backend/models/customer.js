const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: String,
    phone: String,

    // optional link to lead
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
    },

    stage: {
      type: String,
      enum: ["Lead", "Contacted", "Proposal", "Won", "Lost"],
      default: "Lead",
    },

    tenantId: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Customer", customerSchema);