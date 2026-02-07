const User = require("../models/user");
const Customer = require("../models/Customer");
const Deal = require("../models/Deal");
const Task = require("../models/task");

exports.getStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const customers = await Customer.countDocuments();
    const deals = await Deal.countDocuments();
    const wonDeals = await Deal.find({ status: "won" });
    const completedTasks = await Task.countDocuments({ completed: true });

    const revenue = wonDeals.reduce(
      (sum, deal) => sum + deal.value,
      0
    );

    res.json({
      users,
      customers,
      deals,
      revenue,
      completedTasks
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};