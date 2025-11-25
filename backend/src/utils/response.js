/**
 * Standard API response formatter
 */
export const sendResponse = (res, statusCode, data = null, error = null, meta = null) => {
  const response = {};
  
  if (data !== null) {
    response.data = data;
  }
  
  if (error !== null) {
    response.error = {
      message: error.message || 'An error occurred',
      details: error.details || [],
    };
  }
  
  if (meta !== null) {
    response.meta = meta;
  }
  
  return res.status(statusCode).json(response);
};

export const sendSuccess = (res, data, meta = null) => {
  return sendResponse(res, 200, data, null, meta);
};

export const sendCreated = (res, data, meta = null) => {
  return sendResponse(res, 201, data, null, meta);
};

export const sendError = (res, statusCode, message, details = []) => {
  return sendResponse(res, statusCode, null, { message, details }, null);
};

