const Dish = require('../models/Dish');

// @desc    Get all dishes
// @route   GET /api/dishes
// @access  Public
const getDishes = async (req, res, next) => {
  try {
    const dishes = await Dish.find({});
    res.json(dishes);
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle dish publish status
// @route   PATCH /api/dishes/:id/toggle
// @access  Public
const toggleDishStatus = async (req, res, next) => {
  try {
    const dish = await Dish.findOne({ dishId: req.params.id });

    if (!dish) {
      return res.status(404).json({ success: false, message: 'Dish not found' });
    }

    dish.isPublished = !dish.isPublished;
    const updatedDish = await dish.save();

    res.json(updatedDish);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDishes,
  toggleDishStatus
};
