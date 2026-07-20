require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');
const Course = require('./models/Course');

const dbUrl = process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/studynotion";

mongoose.connect(dbUrl, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log("Checking categories and courses...");
    const categories = await Category.find({});
    for (let cat of categories) {
      if (cat.courses && cat.courses.length > 0) {
        console.log(`Category '${cat.name}' has ${cat.courses.length} courses.`);
      }
    }
    
    const courses = await Course.find({});
    for (let c of courses) {
      console.log(`Course '${c.courseName}' - Status: ${c.status} - CategoryID: ${c.category}`);
    }

    process.exit(0);
  })
  .catch(err => {
    console.error("DB connection error:", err);
    process.exit(1);
  });
