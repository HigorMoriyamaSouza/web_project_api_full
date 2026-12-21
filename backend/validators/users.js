/*
 * USER DATA VALIDATION:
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


//REGISTRATION:
module.exports.validateRegistration = celebrate({
  [Segments.BODY]: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
    name: Joi.string().min(2).max(30),
    about: Joi.string().min(2).max(30),
    avatar: Joi.string().custom(validateURL),
  }),
});

//LOGIN:
module.exports.validateLogin = celebrate({
  [Segments.BODY]: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
});

//UPDATE USER PROFILE:
module.exports.validateUserUpdate = celebrate({
  [Segments.BODY]: Joi.object({
    email: Joi.string().email(),
    name: Joi.string().min(2).max(30),
    about: Joi.string().min(2).max(30),
  }).min(1),
});

//UPDATE AVATAR:
module.exports.validateAvatarUpdate = celebrate({
  [Segments.BODY]: Joi.object({
    avatar: Joi.string().required().custom(validateURL),
  }),
});

//VALIDATE USER ID:
module.exports.validateUserId = celebrate({
  [Segments.PARAMS]: Joi.object({
    id: Joi.string().hex().length(24).required(),
  }),
});
