const {sql} = require("../db/connection");

const getTeacherByIdentityNumber = async (identityNumber) => {
    const result = await sql.query`
    SELECT Id, FullName, IdentityNumber, ClassName, Role
    FROM Users
    WHERE IdentityNumber = ${identityNumber}
      AND Role = 'Teacher'
  `;
    return result.recordset[0];
};

module.exports = {
    getTeacherByIdentityNumber
};