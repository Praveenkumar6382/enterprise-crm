const Lead = require("../models/Lead");
const Customer = require("../models/Customer");

exports.getReports = async (req, res) => {
  try {
    const tenantId = req.user?.tenantId;

    if (!tenantId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const leadsByStatus = await Lead.aggregate([
      { $match: { tenantId } },
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);

    const customersByStage = await Customer.aggregate([
      { $match: { tenantId } },
      { $group: { _id: "$stage", count: { $sum: 1 } } }
    ]);

    const totalLeads = await Lead.countDocuments({ tenantId });

    const wonDeals = await Customer.countDocuments({
      tenantId,
      stage: "Won",
    });

    const conversionRate =
      totalLeads > 0
        ? Number(((wonDeals / totalLeads) * 100).toFixed(1))
        : 0;

    res.json({
      summary: {
        totalLeads,
        wonDeals,
        conversionRate,
      },
      breakdown: {
        leadsByStatus,
        customersByStage,
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};