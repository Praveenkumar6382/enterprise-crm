const ActivityLog = require("../models/ActivityLog");

const logActivity = async (
  userId,
  action,
  module,
  details
) => {
    console.log("Activity logger running");
  try {
    await ActivityLog.create({
      user: userId,
      action,
      module,
      details,
    });
  } catch (err) {
    console.log(err);
  }
};

module.exports = logActivity;