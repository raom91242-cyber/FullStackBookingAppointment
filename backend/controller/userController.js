const User = require('../models/userModel');

const addUser = async (req, res) => {
    try {
        const user = await User.create({
            UserName: req.body.UserName || req.body.name,
            Phone_Number: req.body.Phone_Number || req.body.phoneNumber || '',
            Email: req.body.Email || req.body.email
        });

        res.status(201).json({
            message: `User is created successfully by ${user.UserName}`,
            user
        });
    } catch (error) {
        console.error('Unable to add user:', error);

        res.status(500).json({
            message: 'Unable to add user',
            error: error.message
        });
    }
};


const getUser = async (req, res) => {
    try {
        const users = await User.findAll();
        res.status(200).json(users);
    } catch (error) {
        console.error('Unable to get users:', error);
        res.status(500).send("Something Went Wrong");
    }
};


const getUserWithId = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json(user);
    } catch (error) {
        console.error('Unable to get user:', error);
        return res.status(500).send("Something Went Wrong");
    }
};

const updateUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        await user.update({
            ...(req.body.UserName || req.body.name ? { UserName: req.body.UserName || req.body.name } : {}),
            ...(req.body.Phone_Number || req.body.phoneNumber ? { Phone_Number: req.body.Phone_Number || req.body.phoneNumber } : {}),
            ...(req.body.Email || req.body.email ? { Email: req.body.Email || req.body.email } : {})
        });
        return res.status(200).json({
            message: 'User updated successfully',
            user
        });
    } catch (error) {
        console.error('Unable to update user:', error);
        return res.status(500).json({
            message: 'Unable to update user',
            error: error.message
        });
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        await user.destroy();
        return res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Unable to delete user:', error);
        return res.status(500).json({
            message: 'Unable to delete user',
            error: error.message
        });
    }
};


module.exports = {
    addUser,
    getUser,
    getUserWithId,
    updateUser,
    deleteUser
};