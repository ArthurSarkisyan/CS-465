const express = require('express');
const router = express.Router();
const { expressjwt: jwt } = require('express-jwt');

// Configure JWT authentication
const auth = jwt({
    secret: process.env.JWT_SECRET,
    algorithms: ['HS256'],
    requestProperty: 'auth'
});

// Import the controllers
const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// GET all trips from MongoDB
router.get('/trips', tripsController.tripsList);

// GET a specific trip by trip code
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// POST a new trip to MongoDB (Protected)
router.post('/trips', auth, tripsController.tripsAddTrip);

// PUT an updated trip into MongoDB (Protected)
router.put('/trips/:tripCode', auth, tripsController.tripsUpdateTrip);

// DELETE an existing trip from MongoDB (Protected)
router.delete('/trips/:tripCode', auth, tripsController.tripsDeleteTrip);

// POST register a new user
router.post('/register', authController.register);

// POST authenticate an existing user
router.post('/login', authController.login);

module.exports = router;