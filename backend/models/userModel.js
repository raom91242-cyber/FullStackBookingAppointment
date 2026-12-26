const { DataTypes } = require('sequelize');

const sequelize = require('../utils/db_connection');

const user = sequelize.define('user', {
    UserName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Phone_Number: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }
})

module.exports = user;