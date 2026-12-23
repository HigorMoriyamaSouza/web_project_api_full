/*
 * CARD DATA VALIDATION:
*/
const { celebrate, Joi, Segments } = require('celebrate');
const validator = require('validator');

/*
 * CUSTOM URL VALIDATION:
*/
const validateURL = (value, helpers) => {
  if (validator.isURL(value, {
    protocols: ['http', 'https'],
    require_protocol: true,
  })) {
    return value;
  }

  return helpers.error('string.uri');
};

// CREATE CARD:
module.exports.validateCardCreation = celebrate({
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(30).required(),
    link: Joi.string().required().custom(validateURL),
  }),
});

// VALIDATE CARD ID:
module.exports.validateCardId = celebrate({
  [Segments.PARAMS]: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
});
