const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Dish = require('./models/Dish');
const connectDB = require('./config/db');
const dishes = require('./data/dishes.json');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Dish.deleteMany();
    await Dish.insertMany(dishes);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error.message}`);
    process.exit(1);
  }
};

importData();
