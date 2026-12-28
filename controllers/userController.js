const { User, Booking, Bus } = require('../models');

// Create User
exports.createUser = async (req, res) => {
    try {
        const { name, email } = req.body;

        const user = await User.create({
            name,
            email
        });

        res.status(201).json({
            message: 'User created successfully',
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all bookings for a specific user with bus details
exports.getUserBookings = async (req, res) => {
    try {
        const userId = req.params.id;

        const bookings = await Booking.findAll({
            where: { userId },
            include: [
                {
                    model: Bus,
                    attributes: ['busNumber']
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