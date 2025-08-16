require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    const products = [
      { name: "Silk Hijab", price: 299, image: "link...", description: "Luxurious silk fabric..." },
      { name: "Sharm Pink Hijab", price: 99, image: "link...", description: "Soft pink hijab..." },
      // Add more product objects here...
    ];
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Database seeded!');
    process.exit();
  })
  .catch(err => console.error(err));
