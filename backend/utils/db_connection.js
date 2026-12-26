const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('travel', 'root', 'mohit',
    {
        host: "localhost",
        dialect: 'mysql',
        port: 3307
    }
);

// (async () => {
//     try {
//         await sequelize.authenticate();
//         console.log("Connection has been created");
//     } catch (error) {
//         console.log(error);
//     }
// })();

module.exports = sequelize;