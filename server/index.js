const express = require('express')
const dotenv = require('dotenv').config();
const cors = require('cors');
const keys = require('./env');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/authRoutes');


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

console.log("DB_URL:", keys.DB_URL); // 🔍 check value
mongoose.connect(keys.DB_URL)
    .then(() => { console.log("Database connected ") })
    .catch((err) => { console.log('Database not connected', err) });





app.use('/', authRoutes);
const PORT = 8000;

app.listen(PORT, () => { console.log(`Server is running on port ${PORT}`) });