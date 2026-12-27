const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db_connection');

const Booking = sequelize.define('booking', {
    seatNumber: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    busId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Booking;
