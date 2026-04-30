const locationRepository = require("../repositories/locationRepository");

async function saveLocation(locationData) {
  const { identityNumber, latitude, longitude, recordedAt } = locationData;

  if (!identityNumber || latitude == null || longitude == null || !recordedAt) {
    throw new Error("Missing required location fields");
  }

  const user = await locationRepository.getUserByIdentityNumber(identityNumber);

  if (!user) {
    throw new Error("User not found");
  }

  await locationRepository.upsertLocation(
    user.Id,
    latitude,
    longitude,
    recordedAt
  );

  return {
    message: "Location saved successfully",
    userId: user.Id,
    fullName: user.FullName,
  };
}

async function getAllStudentLocations() {
  return await locationRepository.getStudentLocations();
}
function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;

  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
const getClassDistanceStatus = async (teacherId) => {
  const teacher = await locationRepository.getUserById(teacherId);

  if (!teacher || teacher.Role !== "Teacher") {
    throw new Error("TEACHER_NOT_FOUND");
  }

  const teacherLocation = await locationRepository.getLocationByUserId(teacherId);

  if (!teacherLocation) {
    throw new Error("TEACHER_LOCATION_NOT_FOUND");
  }

  const students = await locationRepository.getStudentLocations();

  return students.map((student) => {
    const distanceKm = calculateDistanceKm(
      teacherLocation.latitude,
      teacherLocation.longitude,
      student.latitude,
      student.longitude
    );

    const isSameClass = student.className === teacher.ClassName;

    return {
      ...student,
      distanceKm: Number(distanceKm.toFixed(2)),
      isTooFar: isSameClass && distanceKm > 3,
      isSameClass,
    };
  });
};


module.exports = {
  saveLocation,
  getAllStudentLocations,
  getClassDistanceStatus
};