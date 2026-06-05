const Notification = require("../models/Notification");

const createNotification = async (
  userId,
  message,
  type = "system"
) => {
    console.log("Notification running");
  try {
    await Notification.create({
      user: userId,
      message,
      type,
    });
  } catch (err) {
    console.log(err);
  }
};

module.exports = createNotification;