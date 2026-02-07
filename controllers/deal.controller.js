const Deal = require("../models/Deal");

// Create
exports.createDeal = async (req, res) => {
  try {
    const deal = await Deal.create({
      ...req.body,
      owner: req.user.id
    });

    res.status(201).json(deal);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get All + Filter by Status
exports.getDeals = async (req, res) => {
  try {
    const { status } = req.query;

    const filter = {};

    if (status) filter.status = status;

    const deals = await Deal.find(filter)
      .populate("customer", "name email")
      .populate("owner", "name email");

    res.json(deals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get One
exports.getDeal = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id)
      .populate("customer", "name email")
      .populate("owner", "name email");

    if (!deal)
      return res.status(404).json({ message: "Deal not found" });

    res.json(deal);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update
exports.updateDeal = async (req, res) => {
  try {
    const deal = await Deal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!deal)
      return res.status(404).json({ message: "Deal not found" });

    res.json(deal);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete
exports.deleteDeal = async (req, res) => {
  try {
    const deal = await Deal.findByIdAndDelete(req.params.id);

    if (!deal)
      return res.status(404).json({ message: "Deal not found" });

    res.json({ message: "Deal deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};