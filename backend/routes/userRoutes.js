const express = require('express');
const userController = require('../controller/userController');

const router = express.Router();

router.post('/add', userController.addUser);
router.get('/get', userController.getUser);
router.get('/get/:id', userController.getUserWithId);
router.put('/edit/:id', userController.updateUser);
router.delete('/delete/:id', userController.deleteUser);

module.exports = router;