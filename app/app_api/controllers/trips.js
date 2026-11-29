const Trip = require('../models/travlr');

// Retrieve all trips from MongoDB
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});

        return res.status(200).json(trips);
    } catch (err) {
        console.error('Error retrieving trips:', err);

        return res.status(500).json({
            message: 'Error retrieving trip data'
        });
    }
};

// Retrieve a specific trip by trip code
const tripsFindByCode = async (req, res) => {
    try {
        const trips = await Trip.find({
            code: req.params.tripCode
        });

        if (trips.length === 0) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trips);
    } catch (err) {
        console.error('Error retrieving trip:', err);

        return res.status(500).json({
            message: 'Error retrieving trip data'
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};