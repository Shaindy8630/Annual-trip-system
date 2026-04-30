const locationService = require("../services/locationService");

async function createOrUpdateLocation(req, res, next) {
  try {
    const result = await locationService.saveLocation(req.body);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

async function getStudentLocations(req, res, next) {
  try {
    const locations = await locationService.getAllStudentLocations();
    res.status(200).json(locations);
  } catch (error) {
    next(error);
  }
}
const getClassDistanceStatus = async (req, res, next) => {
  try {
    const teacherId = Number(req.params.teacherId);

    const result = await locationService.getClassDistanceStatus(teacherId);

    res.json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrUpdateLocation,
  getStudentLocations,
    getClassDistanceStatus
};