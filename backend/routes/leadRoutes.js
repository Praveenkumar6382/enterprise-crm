const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const {
  addLead,
  getLeads,
  getLead,
  updateLead,
  deleteLead,
} = require("../controllers/leadController");

// Create Lead
router.post(
  "/",
  auth,
  authorize("admin", "manager", "sales"),
  addLead
);

// Get All Leads
router.get(
  "/",
  auth,
  authorize("admin", "manager", "sales"),
  getLeads
);

// Get Single Lead
router.get(
  "/:id",
  auth,
  authorize("admin", "manager", "sales"),
  getLead
);

// Update Lead
router.put(
  "/:id",
  auth,
  authorize("admin", "manager", "sales"),
  updateLead
);

// Delete Lead
router.delete(
  "/:id",
  auth,
  authorize("admin", "manager"),
  deleteLead
);

module.exports = router;