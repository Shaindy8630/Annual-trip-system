const userService = require("../services/userService");

const createTeacher = async (req, res, next) => {
  try {
    const { fullName, identityNumber, className } = req.body;

    const result = await userService.createTeacher(
      fullName,
      identityNumber,
      className
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
};
const createStudent = async (req, res, next) => {
  try {
    const { fullName, identityNumber, className } = req.body;

    const result = await userService.createStudent(
      fullName,
      identityNumber,
      className
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getAllStudents = async (req, res, next) => {
  try {
    const result = await userService.getAllStudents();
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getAllTeachers = async (req, res, next) => {
  try {
    const result = await userService.getAllTeachers();
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getStudentsByClass = async (req, res, next) => {
  try {
    const { className } = req.params;
    const result = await userService.getStudentsByClass(className);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getUserByIdentityNumber = async (req, res, next) => {
  try {
    const { identityNumber } = req.params;
    const result = await userService.getUserByIdentityNumber(identityNumber);

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTeacher,
  createStudent,
  getAllStudents,
  getAllTeachers,
  getStudentsByClass,
  getUserByIdentityNumber
};
