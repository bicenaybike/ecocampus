const productModel = require("../models/productModel");
const jwt = require("jsonwebtoken");

async function list(req, res) {
  try{
  const items = await productModel.getAll();
  res.json(items);

} catch (err) {
  res.status(500).json({ message: "Ürünler getirilirken hata oluştu" });

}
}

async function detail(req, res) {
  const item = await productModel.getById(req.params.id);
  if (!item) return res.status(404).json({ message: "Ürün bulunamadı" });

 
  const header = req.headers.authorization;
  let loggedIn = false;

  if (header && header.startsWith("Bearer ")) {
    try {
      jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
      loggedIn = true;
    } catch {}
  }

 
  if (!loggedIn) {
    const { contact, ...rest } = item;
    return res.json(rest);
  }

  res.json(item);
}

async function create(req, res) {
  const {
    title,
    price = 0,
    description = "",
    image_url = "",
    category_id = null,
    contact = "",
  } = req.body;

  if (!title) return res.status(400).json({ message: "title zorunlu" });

  const created = await productModel.create({
    title,
    price,
    description,
    image_url,
    category_id,
    contact,
    user_id: req.user.id,
  });

  res.status(201).json(created);
}

async function update(req, res) {
  const updated = await productModel.update(
    req.params.id,
    req.user.id,
    req.body
  );
  if (!updated) return res.status(404).json({ message: "Ürün yok veya yetkin yok" });
  res.json(updated);
}

async function remove(req, res) {
  const count = await productModel.remove(req.params.id, req.user.id);
  if (!count) return res.status(404).json({ message: "Ürün yok veya yetkin yok" });
  res.json({ message: "Silindi" });
}

module.exports = { list, detail, create, update, remove };