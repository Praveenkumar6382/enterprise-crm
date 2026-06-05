const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // SaaS Tenant Isolation
    tenantId: {
      type: String,
      required: true,
      index: true,
    },

    // User Details
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    // RBAC Roles
    role: {
      type: String,
      enum: ["admin", "manager", "sales"],
      default: "sales",
      required: true,
    },

    // Account Status
    isActive: {
      type: Boolean,
      default: true,
    },

    

    // Lead Ownership
    assignedLeads: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lead",
      },
    ],
  },
  {
    timestamps: true,
  }
);

/**
 * Same email allowed across tenants
 * Not allowed inside same tenant
 */
userSchema.index(
  {
    tenantId: 1,
    email: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model("User", userSchema);