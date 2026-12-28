const User = require('./User');
const Bus = require('./Bus');
const Booking = require('./Booking');

// User and Booking relationship
User.hasMany(Booking, {
    foreignKey: 'userId'
});

Booking.belongsTo(User, {
    foreignKey: 'userId'
});

// Bus and Booking relationship
Bus.hasMany(Booking, {
    foreignKey: 'busId'
});

Booking.belongsTo(Bus, {
    foreignKey: 'busId'
});

module.exports = {
    User,
    Bus,
    Booking
};