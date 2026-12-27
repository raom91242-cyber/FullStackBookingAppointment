const express = require('express');
const path = require('path');
const sequelize = require('./utils/db_connection');
const userRoutes = require('./routes/userRoutes');
const busRoutes = require('./routes/busRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
require('./models');

const app = express();
const port = 3000;

app.use(express.json());
app.use('/user', userRoutes);
app.use('/users', userRoutes);
app.use('/buses', busRoutes);
app.use('/bookings', bookingRoutes);
app.use(express.static(path.join(__dirname, '..', 'frontend')));

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been created');

        await sequelize.sync();

        app.listen(port, () => {
            console.log(`app listening on port ${port}!`);
        });
    } catch (error) {
        console.error('Unable to start server:', error);
    }
};

startServer();

