const express = require("express");
const cors = require("cors");
require("dotenv").config();

console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASSWORD:", process.env.DB_PASSWORD);
console.log("DB_NAME:", process.env.DB_NAME);

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes"); 
const categoryRoutes=require("./routes/categoryRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/categories",categoryRoutes);

app.get("/", (req, res) => {
  res.send("EcoCampus API çalışıyor");
});

app.use("/api/auth", authRoutes);        
app.use("/api/products", productRoutes); 

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port", PORT);

});