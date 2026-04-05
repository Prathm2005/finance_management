const Record = require("../models/record.js")

exports.createRecord = async (req, res) => {
  const record = await Record.create({ ...req.body, user: req.user.id });
  res.json(record);
};

exports.getRecords = async (req, res) => {
  const records = await Record.find({ user: req.user.id });
  res.json(records);
};

exports.deleteRecord = async (req, res) => {
  await Record.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};

exports.summary = async (req, res) => {
  const records = await Record.find({ user: req.user.id });

  let income = 0, expense = 0;

  records.forEach(r => {
    if (r.type === "income") income += r.amount;
    else expense += r.amount;
  });

  res.json({
    totalIncome: income,
    totalExpense: expense,
    balance: income - expense
  });
};