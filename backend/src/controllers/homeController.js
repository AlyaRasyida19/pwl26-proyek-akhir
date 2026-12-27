const { getWelcomeMessage } = require('../services/homeService');

const getHome = (req, res) => {
    const message = getWelcomeMessage();

    res.send(message);
};

module.exports = {
    getHome
};
