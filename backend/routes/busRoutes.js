const express = require('express');
const router = express.Router();
const { Bus, Booking, User } = require('../models');

router.post('/', async (req, res) => {
    try {
        const bus = await Bus.create(req.body);
        res.status(201).json(bus);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        res.json(await Bus.findAll());
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id/bookings', async (req, res) => {
    try {
        const bus = await Bus.findByPk(req.params.id);
        if (!bus) return res.status(404).json({ message: 'Bus not found' });

        const bookings = await Booking.findAll({
            where: { busId: req.params.id },
            attributes: ['id', 'seatNumber'],
            include: [{ model: User, as: 'user', attributes: ['UserName', 'Email'] }]
        });
        res.json(bookings.map((booking) => ({
            id: booking.id,
            seatNumber: booking.seatNumber,
            user: {
                name: booking.user.UserName,
                email: booking.user.Email
            }
        })));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
