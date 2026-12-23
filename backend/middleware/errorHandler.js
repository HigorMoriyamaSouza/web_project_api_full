/*
 * CENTRALIZED ERROR MIDDLEWARE:
*/
module.exports = (error, request, response, next) => {
  const { statusCode = 500 } = error;

  const message = (statusCode === 500)
    ? 'An internal server error has occurred!'
    : error.message;

  response.status(statusCode).send({ message });
};
