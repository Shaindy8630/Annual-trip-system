const userRepository = require("../repositories/userRepository");

const createTeacher = async (fullName, identityNumber, className) => {

  const existingUser = await userRepository.findUserByIdentityNumber(identityNumber);

if (existingUser) {
  throw new Error("IDENTITY_EXISTS");
}
  const existingTeacher = await userRepository.findTeacherByClassName(className);

  if (existingTeacher) {
    throw new Error("A teacher already exists for this class");
  }

  const newTeacher = await userRepository.createUser(
    fullName,
    identityNumber,
    className,
    "Teacher"
  );

  return {
    success: true,
    data: newTeacher,
  };
};

const createStudent = async (fullName, identityNumber, className) => {
  const existingUser = await userRepository.findUserByIdentityNumber(identityNumber);

if (existingUser) {
  throw new Error("IDENTITY_EXISTS");
}
  const newStudent = await userRepository.createUser(
    fullName,
    identityNumber,
    className,
    "Student"
  );

  return {
    success: true,
    data: newStudent
  };
};

const getAllStudents = async () => {
  const students = await userRepository.getAllStudents();

  return {
    success: true,
    data: students
  };
};
const getAllTeachers = async () => {
  const teachers = await userRepository.getAllTeachers();  

    return {
        success: true,
        data: teachers
    };
}; 
const getStudentsByClass = async (className) => {
  const students = await userRepository.getStudentsByClass(className);

  return {
    success: true,
    data: students
  };
}; 

const getUserByIdentityNumber = async (identityNumber) => {
  const user = await userRepository.getUserByIdentityNumber(identityNumber);

  if (!user) {
    return {
      success: false,
      message: "לא נמצא משתמש"
    };
  }

  return {
    success: true,
    data: user
  };
};

module.exports = {
  createTeacher,
  createStudent,
  getAllStudents,
  getAllTeachers,
  getStudentsByClass,
  getUserByIdentityNumber
};