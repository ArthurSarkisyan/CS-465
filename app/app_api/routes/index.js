const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// GET all trips from MongoDB
router.get('/trips', tripsController.tripsList);

// GET a specific trip by trip code
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// POST a new trip to MongoDB
router.post('/trips', tripsController.tripsAddTrip);

// PUT an updated trip into MongoDB
router.put('/trips/:tripCode', tripsController.tripsUpdateTrip);

// DELETE an existing trip from MongoDB
router.delete('/trips/:tripCode', tripsController.tripsDeleteTrip);

module.exports = router;