const redis = require("../config/redis");

const getDashboard = async (req, res) => {
  try {

    // Check cache
    const cachedData =
      await redis.get("dashboard");

    if (cachedData) {
      console.log("Data from Redis");

      return res.json(
        JSON.parse(cachedData)
      );
    }

    console.log("Data from MongoDB");

    // Temporary dashboard data
    const dashboardData = {
      totalLeads: 120,
      totalCustomers: 50,
      totalSales: 25,
    };

    // Store in Redis for 60 sec
    await redis.set(
      "dashboard",
      JSON.stringify(dashboardData),
      "EX",
      60
    );

    res.json(dashboardData);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboard,
};