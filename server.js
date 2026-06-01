const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv').config();
const port = 5000;

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(cors()); // Autorise le React à se connecter

app.use('/api/terrains', require('./routes/route.terrain'));

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
