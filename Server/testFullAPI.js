require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
require('./models/Course'); // require Course model
require('./models/User');
require('./models/RatingAndReview');

const dbUrl = process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/studynotion";

function getRandomInt(max) {
  return Math.floor(Math.random() * max)
}

mongoose.connect(dbUrl, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    const cat = await Category.findOne({ name: "Agentic AI" });
    const categoryId = cat._id;
    
    // 1
    const selectedCategory = await Category.findById(categoryId).populate({
        path: "courses",
        match: { status: "Published" },
        populate: "ratingAndReviews",
      }).exec();

    // 2
    const categoriesExceptSelected = await Category.find({
      _id: { $ne: categoryId },
    });
    let differentCategory = await Category.findOne(
      categoriesExceptSelected[getRandomInt(categoriesExceptSelected.length)]._id
    ).populate({
        path: "courses",
        match: { status: "Published" },
      }).exec();
      
    // 3
    const allCategories = await Category.find()
      .populate({
        path: "courses",
        match: { status: "Published" },
        populate: {
          path: "instructor",
        },
      }).exec();
    const allCourses = allCategories.flatMap((category) => category.courses);
    const mostSellingCourses = allCourses
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 10);
      
    console.log("Success! Returning:", {
      selectedCategory,
      differentCategory,
      mostSellingCourses
    });
    process.exit(0);
  });
