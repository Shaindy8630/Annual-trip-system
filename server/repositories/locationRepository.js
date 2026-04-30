const { sql } = require("../db/connection");

const getUserByIdentityNumber = async (identityNumber) => {
  const result = await sql.query`
    SELECT Id, FullName, IdentityNumber, ClassName, Role
    FROM Users
    WHERE IdentityNumber = ${identityNumber}
  `;

  return result.recordset[0];
};

const upsertLocation = async (userId, latitude, longitude, recordedAt) => {
  await sql.query`
    IF EXISTS (SELECT 1 FROM Locations WHERE user_id = ${userId})
    BEGIN
      UPDATE Locations
      SET
        latitude = ${latitude},
        longitude = ${longitude},
        recorded_at = ${recordedAt}
      WHERE user_id = ${userId}
    END
    ELSE
    BEGIN
      INSERT INTO Locations (user_id, latitude, longitude, recorded_at)
      VALUES (${userId}, ${latitude}, ${longitude}, ${recordedAt})
    END
  `;
};

const getStudentLocations = async () => {
  const result = await sql.query`
    SELECT
      u.Id AS userId,
      u.FullName AS fullName,
      u.ClassName AS className,
      l.latitude,
      l.longitude,
      l.recorded_at AS recordedAt
    FROM Locations l
    INNER JOIN Users u ON u.Id = l.user_id
    WHERE u.Role = 'Student'
  `;

  return result.recordset;
};
const getUserById = async (userId) => {
  const result = await sql.query`
    SELECT Id, FullName, ClassName, Role
    FROM Users
    WHERE Id = ${userId}
  `;

  return result.recordset[0];
};

const getLocationByUserId = async (userId) => {
  const result = await sql.query`
    SELECT user_id AS userId, latitude, longitude, recorded_at AS recordedAt
    FROM Locations
    WHERE user_id = ${userId}
  `;

  return result.recordset[0];
};

const getStudentLocationsByClassName = async (className) => {
  const result = await sql.query`
    SELECT
      u.Id AS userId,
      u.FullName AS fullName,
      u.ClassName AS className,
      l.latitude,
      l.longitude,
      l.recorded_at AS recordedAt
    FROM Users u
    INNER JOIN Locations l ON u.Id = l.user_id
    WHERE u.Role = 'Student'
      AND u.ClassName = ${className}
  `;

  return result.recordset;
};
module.exports = {
  getUserByIdentityNumber,
  upsertLocation,
  getStudentLocations,
  getUserById,
  getLocationByUserId,
  getStudentLocationsByClassName
};