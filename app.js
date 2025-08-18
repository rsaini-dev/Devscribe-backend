const dotenv = require('dotenv');
dotenv.config(); 
const express = require("express");
const app = express();
const cors = require('cors');
const connectDB = require('./config/db');
const cookieParser = require("cookie-parser")
const userRoutes = require("./routes/userRoutes")
const postRoutes = require("./routes/postRoutes")


const BASE_URL = process.env.BASE_URL;
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors({
  origin: "http://localhost:5173", // your frontend URL
  credentials: true // needed if you send cookies or auth headers
}));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/users', userRoutes);
app.use('/posts', postRoutes)


app.listen(PORT, () => {
  console.log(`🚀 Server running on ${BASE_URL || 'http://localhost:' + PORT}`);
});