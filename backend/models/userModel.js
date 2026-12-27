const { DataTypes } = require('sequelize');

const sequelize = require('../utils/db_connection');

const user = sequelize.define('user', {
    UserName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Phone_Number: {
        type: DataTypes.STRING,
        allowNull: true
    },
    Email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    name: {
        type: DataTypes.VIRTUAL,
        get() {
            return this.getDataValue('UserName');
        }
    },
    email: {
        type: DataTypes.VIRTUAL,
        get() {
            return this.getDataValue('Email');
        }
    }
})

module.exports = user;