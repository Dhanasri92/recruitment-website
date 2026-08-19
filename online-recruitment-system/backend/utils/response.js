const sendSuccess = (res, statusCode, message, data = null) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

const sendError = (res, statusCode, message, error = null) => {
  const payload = {
    success: false,
    message,
  };

  if (process.env.NODE_ENV !== "production" && error) {
    payload.error = error.message;
  }

  return res.status(statusCode).json(payload);
};

module.exports = { sendSuccess, sendError };
