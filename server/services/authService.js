const authRepository = require('../repositories/authRepository');

const login = async (identityNumber) => {
    const teacher = await authRepository.getTeacherByIdentityNumber(identityNumber);

    if (!teacher) {
        return{
            success: false,
            message: "אין הרשאה לאתר"
        };
    }
    return {
        success: true,
        data: teacher
    };
};
module.exports = {
    login
};
        