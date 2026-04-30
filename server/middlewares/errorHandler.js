function errorHandler(err, req, res, next) {
  console.error("Unhandled error:", err);

  const knownErrors = {
    "User not found": {
      status: 404,
      message: "User not found",
    },
    "Missing required location fields": {
      status: 400,
      message: "Missing required location fields",
    },
    "TEACHER_NOT_FOUND": {
      status: 404,
      message: "Teacher not found",
    },
    "TEACHER_LOCATION_NOT_FOUND": {
      status: 404,
      message: "Teacher location not found",
    },
    "A teacher already exists for this class": {
      status: 400,
      message: "A teacher already exists for this class",
    },
    "IDENTITY_EXISTS": {
      status: 400,
      message: "Identity number already exists",
    },
    "INVALID_IDENTITY_NUMBER": {
      status: 400,
      message: "Identity number must contain exactly 9 digits",
    },
  };

  const errorInfo = knownErrors[err.message] || {
    status: 500,
    message: "Server error",
  };

  res.status(errorInfo.status).json({
    message: errorInfo.message,
  });
}

module.exports = errorHandler;