const express = require('express');
const userController = require('../controller/userController');
const { Booking, Bus } = require('../models');

const router = express.Router();

router.post('/', userController.addUser);
router.get('/', userController.getUser);
router.post('/add', userController.addUser);
router.get('/get', userController.getUser);
router.get('/get/:id', userController.getUserWithId);
router.put('/edit/:id', userController.updateUser);
router.delete('/delete/:id', userController.deleteUser);
router.get('/:id/bookings', async (req, res) => {
    try {
        const bookings = await Booking.findAll({
            where: { userId: req.params.id },
            attributes: ['id', 'seatNumber'],
            include: [{ model: Bus, as: 'bus', attributes: ['busNumber'] }]
        });
        res.json(bookings.map((booking) => ({
            id: booking.id,
            seatNumber: booking.seatNumber,
            bus: { busNumber: booking.bus.busNumber }
        })));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;