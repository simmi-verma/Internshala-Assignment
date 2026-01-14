const mongoose = require("mongoose");

module.exports = async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/intern-task");
  console.log("MongoDB Connected");
};
