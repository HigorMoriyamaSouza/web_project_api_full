const jwt = require('jsonwebtoken');

module.exports = (request, response, next) => {
  const { authorization } = request.headers;
  let payload;


  if (!authorization || !authorization.startsWith('Bearer ')) {
    console.log(authorization);
    return response.status(401).send({ message: 'Authorization required!' });
  }

  const token = authorization.replace('Bearer ', '');

  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return response.status(401).send({ message: 'Authorization required!'});
  }

  request.user = payload;

  next();
}