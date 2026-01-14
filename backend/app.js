const express = require("express");
const cors = require("cors"); 
const app = express();
require("dotenv").config();


app.use(cors({
  origin: process.env.CLIENT_URL, 
  credentials: true,             
}));

app.use(express.json());


app.use("/api/v1/auth", require("./routes/auth.routes"));
app.use("/api/v1/tasks", require("./routes/task.routes"));

module.exports = app;
