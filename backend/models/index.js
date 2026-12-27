const User = require('./userModel');
const Bus = require('./busModel');
const Booking = require('./bookingModel');

User.hasMany(Booking, { foreignKey: 'userId', as: 'bookings', onDelete: 'CASCADE' });
Booking.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Bus.hasMany(Booking, { foreignKey: 'busId', as: 'bookings', onDelete: 'CASCADE' });
Booking.belongsTo(Bus, { foreignKey: 'busId', as: 'bus' });

module.exports = { User, Bus, Booking };
