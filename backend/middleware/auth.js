const jwt = require('jsonwebtoken');

module.exports = (request, response, next) => {
  const { authorization } = request.headers;

  if (!authorization || !authorization.startsWith('Bearer')) {
    return response.status(403).send({ message: 'Authorization required!' });
  }

  require('dotenv').config();
  const { NODE_ENV, JWT_SECRET } = process.env;
  const token = authorization.replace('Bearer ', '');

  let payload;

  try {
    payload = jwt.verify(token, (NODE_ENV === 'production') ? JWT_SECRET : 'not-very-secret-key');
  } catch (error) {
    return response.status(403).send({ message: 'Authorization required!'});
  }

  request.user = payload;

  next();
}