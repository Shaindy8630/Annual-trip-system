const express = require("express");
const router = express.Router();
const locationController = require("../controllers/locationController");

router.post("/", locationController.createOrUpdateLocation);
router.get("/students", locationController.getStudentLocations);
router.get(
  "/class-distance/:teacherId",
  locationController.getClassDistanceStatus
);

module.exports = router;