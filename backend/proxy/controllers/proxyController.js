const httpClient = require('../utils/httpClient');
const { StatusCodes } = require('http-status-codes'); // <-- use npm package

const forwardRequest = async (req, res, next) => {
  try {
    const { method, originalUrl, body, headers } = req;

    // Forward request to backend
    const backendRes = await httpClient({
      method,
      url: originalUrl.replace('/api', ''), // Remove /api prefix
      data: body,
      headers: {
        ...headers,
        'X-User-Id': req.user?.id,
        'X-User-Role': req.user?.role
      }
    });

    res.status(backendRes.status || StatusCodes.OK).json(backendRes.data);
  } catch (err) {
    // If backend fails without status, default to 500
    const status = err.response?.status || StatusCodes.INTERNAL_SERVER_ERROR;
    const data = err.response?.data || { message: err.message || 'Internal Server Error' };
    res.status(status).json(data);
  }
};

module.exports = { forwardRequest };
