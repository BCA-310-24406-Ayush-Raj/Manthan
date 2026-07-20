require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
require('./models/Course'); // require Course model for population

const dbUrl = process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/studynotion";

mongoose.connect(dbUrl, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    const categories = await Category.find();
    for (const cat of categories) {
      if (cat.name === "Agentic AI" || cat.name === "Agentic ai") {
        const selectedCategory = await Category.findById(cat._id).populate({
          path: "courses",
          match: { status: "Published" },
        }).exec();
        console.log("Selected category populated:", JSON.stringify(selectedCategory, null, 2));
      }
    }
    process.exit(0);
  });
