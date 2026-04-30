function validateUser(req, res, next) {
  const { fullName, identityNumber, className } = req.body;

  if (!fullName || !identityNumber || !className) {
    return res.status(400).json({
      message: "יש למלא שם מלא, תעודת זהות וכיתה",
    });
  }

  if (!/^\d{9}$/.test(identityNumber)) {
    return res.status(400).json({
      message: "תעודת זהות חייבת להכיל בדיוק 9 ספרות",
    });
  }

  if (fullName.trim().length < 2) {
    return res.status(400).json({
      message: "שם קצר מדי",
    });
  }
  req.body.fullName = fullName.trim();
  req.body.className = className.trim();

  next();
}

module.exports = validateUser;