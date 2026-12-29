require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const { P } = require("./config");

const item = (name, price, category, image, description, stock = 10) => ({
  name, price, category, image: `/images/${image}`, description, stock,
});

const products = [
  item("Short Cake", 7900, "Picnic Club", "picnicclub/shortcake.webp", "A sweet pink outfit for sunny picnic days."),
  item("Mochi", 10350, "Picnic Club", "picnicclub/mochi.webp", "Soft, light and comfortable, in a fresh shade."),
  item("Picnic", 10350, "Picnic Club", "picnicclub/picnic.webp", "The signature look of our Picnic Club collection."),
  item("Cloudy", 10350, "Picnic Club", "picnicclub/cloudy.webp", "A breezy everyday style in cool tones.", 2),
  item("Sea Foam", 10350, "Picnic Club", "picnicclub/seafoam.webp", "A calm, clean design for warm weather.", 0),
  item("Easy Peasy Kids Tee", 990, "Juniors", "juniors/yellkid.webp", "An easy cotton tee for little ones."),
  item("Cute Lily Kids Outfit", 2450, "Juniors", "juniors/orangekid.webp", "A bright and playful outfit for juniors."),
  item("Office Basics Top", 3200, "Essentials", "collections/office.webp", "A neat wardrobe basic for work or study."),
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({}); // clear first, so re-running never duplicates
    await Product.insertMany(products.slice(0, P));
    console.log(`Seeded ${P} products`);
  } catch (err) {
    console.error("Seeding failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
