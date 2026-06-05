const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const User = require("../models/User");

router.get(
  "/users",
  auth,
  authorize("admin"),
  async (req, res) => {
    const users = await User.find({
      tenantId: req.user.tenantId,
    });

    res.json(users);
  }
);

module.exports = router;