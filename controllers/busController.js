const { Bus, Booking, User } = require('../models');

// Create Bus
exports.createBus = async (req, res) => {
    try {
        const {
            busNumber,
            totalSeats,
            availableSeats
        } = req.body;

        const bus = await Bus.create({
            busNumber,
            totalSeats,
            availableSeats
        });

        res.status(201).json({
            message: 'Bus created successfully',
            bus
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all bookings for a specific bus with user details
exports.getBusBookings = async (req, res) => {
    try {
        const busId = req.params.id;

        const bookings = await Booking.findAll({
            where: { busId },
            include: [
                {
                    model: User,
                    attributes: ['name', 'email']
                }
            ],
            attributes: ['id', 'seatNumber']
        });

        res.status(200).json(bookings);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};