const express = require('express'); 
const sequelize = require('./config/database');

require('./models');

const userRoutes = require('./routes/userRoutes');
const busRoutes = require('./routes/busRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

app.use(express.json());

// Routes
app.use('/users', userRoutes);
app.use('/buses', busRoutes);
app.use('/bookings', bookingRoutes);

// Database connection
sequelize.sync({ alter: true })
    .then(() => {
        console.log('Database connected successfully');

        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });
    })
    .catch((error) => {
        console.log('Database connection failed:', error);
    });