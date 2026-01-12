const categoryModel = require("../models/categoryModel");

async function list(req, res) {
  const cats = await categoryModel.getAll();
  res.json(cats);
}

module.exports = { list };