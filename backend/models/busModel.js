const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db_connection');

const Bus = sequelize.define('bus', {
    busNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    totalSeats: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    availableSeats: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = Bus;
