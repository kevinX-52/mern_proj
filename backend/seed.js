require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mern_task1";

const sampleProducts = [
  {
    name: "Wireless Headphones",
    price: 79.99,
    category: "Electronics",
    description: "Over-ear Bluetooth headphones with active noise cancellation.",
  },
  {
    name: "Mechanical Keyboard",
    price: 119.5,
    category: "Accessories",
    description: "Compact 75% mechanical keyboard with tactile switches.",
  },
  {
    name: "Ceramic Coffee Mug",
    price: 18.0,
    category: "Home",
    description: "Matte-finish 12 oz mug for daily coffee or tea.",
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    await Product.deleteMany({});
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${inserted.length} products.`);
  } catch (err) {
    console.error("Seed failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
