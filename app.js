const dotenv = require('dotenv');
dotenv.config(); 
const express = require("express");
const app = express();
const cors = require('cors');
const connectDB = require('./config/db');
const cookieParser = require("cookie-parser")
const userRoutes = require("./routes/userRoutes")


const BASE_URL = process.env.BASE_URL;
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/users', userRoutes);

app.get("/", (req, res) => {
  res.send("Todo backend is running");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on ${BASE_URL || 'http://localhost:' + PORT}`);
});