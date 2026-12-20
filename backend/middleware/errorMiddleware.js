function notFound(req, res, _next) {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
}

function errorHandler(error, _req, res, _next) {
  console.error(error);

  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false, message: "Database validation failed.",
      errors: Object.values(error.errors).map((item) => item.message)
    });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid data format." });
  }
  if (error.code === 11000) {
    return res.status(409).json({ success: false, message: "A record with this value already exists." });
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.statusCode ? error.message : "Internal server error."
  });
}

module.exports = { notFound, errorHandler };
