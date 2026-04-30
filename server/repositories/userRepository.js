const {sql} = require("../db/connection");
 
const createUser = async (fullName, identityNumber, className, role) => {

    const result = await sql.query`
    INSERT INTO Users (FullName, IdentityNumber, ClassName, Role)
    OUTPUT INSERTED.Id, INSERTED.FullName, INSERTED.IdentityNumber, INSERTED.ClassName, INSERTED.Role
    VALUES (${fullName}, ${identityNumber}, ${className}, ${role})
  `;
    return result.recordset[0];
};

const getAllStudents = async () => {
  const result = await sql.query`
    SELECT Id, FullName, IdentityNumber, ClassName, Role
    FROM Users
    WHERE Role = 'Student'
  `;

  return result.recordset;
};

const getAllTeachers = async () => {
  const result = await sql.query`
    SELECT Id, FullName, IdentityNumber, ClassName, Role
    FROM Users
    WHERE Role = 'Teacher'
  `;
  return result.recordset;
};

const getStudentsByClass = async (className) => {
  const result = await sql.query`
    SELECT Id, FullName, IdentityNumber, ClassName, Role
    FROM Users
    WHERE Role = 'Student' AND ClassName = ${className}
  `;

  return result.recordset;
};
const getUserByIdentityNumber = async (identityNumber) => {
  const result = await sql.query`
      SELECT Id, FullName, IdentityNumber, ClassName, Role
      FROM Users
      WHERE IdentityNumber = ${identityNumber}
    `;

  return result.recordset[0];
};

const findTeacherByClassName = async (className) => {
  const result = await sql.query`
    SELECT Id, FullName, ClassName, Role
    FROM Users
    WHERE ClassName = ${className} AND Role = 'Teacher'
  `;

  return result.recordset[0];
};
const findUserByIdentityNumber = async (identityNumber) => {
  const result = await sql.query`
    SELECT Id, FullName, IdentityNumber
    FROM Users
    WHERE IdentityNumber = ${identityNumber}
  `;

  return result.recordset[0];
};

module.exports = {
    createUser,
    getAllStudents,
    getAllTeachers,
    getStudentsByClass,
    getUserByIdentityNumber,
    findTeacherByClassName,
    findUserByIdentityNumber
};

   