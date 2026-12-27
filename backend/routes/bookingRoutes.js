const express = require('express');
const router = express.Router();
const { Booking, User, Bus } = require('../models');

router.post('/', async (req, res) => {
    try {
        const { userId, busId, seatNumber } = req.body;
        if (!await User.findByPk(userId)) return res.status(404).json({ message: 'User not found' });
        if (!await Bus.findByPk(busId)) return res.status(404).json({ message: 'Bus not found' });

        const booking = await Booking.create({ userId, busId, seatNumber });
        res.status(201).json(booking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        res.json(await Booking.findAll({
            include: [
                { model: User, as: 'user', attributes: ['UserName', 'Email'] },
                { model: Bus, as: 'bus', attributes: ['busNumber'] }
            ]
        }));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
