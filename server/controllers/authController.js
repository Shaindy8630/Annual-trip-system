const autheService = require('../services/authService');

const login = async (req, res, next) => {
    try {
        const { identityNumber } = req.body;

        const result = await autheService.login(identityNumber);

        if (!result.success) {
            return res.status(403).json(result);
        }

        return res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    login
};