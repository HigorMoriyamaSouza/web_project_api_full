/*
 * AUTHENTICATION MEDDLEWARE:
*/
const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config');

module.exports = (request, response, next) => {
  const { authorization } = request.headers;
  let payload;


  if (!authorization || !authorization.startsWith('Bearer ')) {
    const error = new Error('Authorization required!');
    error.statusCode = 401;
    return next(error);
  }

  const token = authorization.replace('Bearer ', '');

  try {
    payload = jwt.verify(token, jwtSecret);
  } catch (error) {
    error.statusCode = 401;
    error.message = 'Authorization required!';
    return next(error);
  }

  request.user = payload;

  next();
}