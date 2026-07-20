require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
require('./models/Course'); // require Course model

const dbUrl = process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/studynotion";

function getRandomInt(max) {
  return Math.floor(Math.random() * max)
}

mongoose.connect(dbUrl, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    const cat = await Category.findOne({ name: "Agentic AI" });
    if (!cat) {
      console.log("No category found");
      process.exit(1);
    }
    const categoryId = cat._id;
    
    // Get courses for other categories
    const categoriesExceptSelected = await Category.find({
      _id: { $ne: categoryId },
    })
    
    let differentCategory = await Category.findOne(
      categoriesExceptSelected[getRandomInt(categoriesExceptSelected.length)]
        ._id
    )
      .populate({
        path: "courses",
        match: { status: "Published" },
      })
      .exec()
      
    console.log("Different category:", differentCategory);
    process.exit(0);
  });
