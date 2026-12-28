const { Booking } = require('../models');

// Create Booking
exports.createBooking = async (req, res) => {
    try {
        const { userId, busId, seatNumber } = req.body;

        const booking = await Booking.create({
            userId,
            busId,
            seatNumber
        });

        res.status(201).json({
            message: 'Booking created successfully',
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};