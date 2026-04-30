const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const validateUser = require("../middlewares/validateUser");

router.post("/teachers", validateUser, userController.createTeacher);
router.post("/students", validateUser, userController.createStudent);
router.get("/students", userController.getAllStudents);
router.get("/teachers", userController.getAllTeachers);
router.get("/students/class/:className", userController.getStudentsByClass);
router.get("/identity/:identityNumber", userController.getUserByIdentityNumber);

module.exports = router;