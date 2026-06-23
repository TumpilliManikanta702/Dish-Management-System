const express = require('express');
const router = express.Router();
const { getDishes, toggleDishStatus } = require('../controllers/dishController');

router.route('/').get(getDishes);
router.route('/:id/toggle').patch(toggleDishStatus);

module.exports = router;
