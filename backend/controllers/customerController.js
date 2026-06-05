const Customer = require("../models/Customer");

const logActivity = require("../utils/ActivityLogger");
const createNotification = require("../utils/createNotification");

// Create Customer
exports.createCustomer = async (req, res) => {
  try {
    const customer = await Customer.create({
      ...req.body,
      tenantId: req.user.tenantId,
    });

    console.log("Customer Created:", customer.name);

    await logActivity(
      req.user.id,
      "CREATE",
      "Customer",
      `Created customer ${customer.name}`
    );

    console.log("Activity Logged");

    await createNotification(
      req.user.id,
      `Customer ${customer.name} created`,
      "customer"
    );

    console.log("Notification Created");

    res.status(201).json(customer);
  } catch (err) {
    console.log("ERROR:", err);

    res.status(500).json({
      message: err.message,
    });
  }
};

// Get all customers
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({
      tenantId: req.user.tenantId,
    });

    res.json(customers);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Get Customer By Id
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findOne({
      _id: req.params.id,
      tenantId: req.user.tenantId,
    });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    res.json(customer);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Pipeline Stage
exports.updateStage = async (req, res) => {
  try {
    const customer = await Customer.findOneAndUpdate(
      {
        _id: req.params.id,
        tenantId: req.user.tenantId,
      },
      {
        stage: req.body.stage,
      },
      {
        new: true,
      }
    );

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    await logActivity(
      req.user.id,
      "UPDATE",
      "Pipeline",
      `${customer.name} moved to ${customer.stage}`
    );

    await createNotification(
      req.user.id,
      `${customer.name} moved to ${customer.stage}`,
      "customer"
    );

    res.json(customer);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Delete Customer
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findOneAndDelete({
      _id: req.params.id,
      tenantId: req.user.tenantId,
    });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    await logActivity(
      req.user.id,
      "DELETE",
      "Customer",
      `Deleted customer ${customer.name}`
    );

    await createNotification(
      req.user.id,
      `Customer ${customer.name} deleted`,
      "customer"
    );

    res.json({
      message: "Customer deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};