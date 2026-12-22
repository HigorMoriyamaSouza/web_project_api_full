/*
 * USERS CONTROLLER:
*/
const User = require('../models/users');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config.js');

//CREATE/REGISTER:
module.exports.createUser = (request, response, next) => {
  const { email, password, name, about, avatar } = request.body || {};

  //Checks password before hashing and saving:
  if (typeof password !== 'string' || password.length < 8) {
    const error = new Error('Password must be at least 8 characters!');
    error.statusCode = 400;
    return next(error);
  }

  return bcrypt.hash(password, 10)
    .then(hash => User.create({
      email: email,
      password: hash,
      name: name,
      about: about,
      avatar: avatar
    }))
    .then(user => {
      const { password, ...userFields } = user.toObject();
      return response.status(201).send({ data: userFields });
    })
    //Handles password hashing and user creation rejection:
    .catch(error => {
      if (error.name === 'ValidationError') {
        error.statusCode = 400;
        error.message = 'Invalid user data!';
        return next(error);
      }

      if (error.code === 11000) {
        error.statusCode = 409;
        error.message = 'The email already exists!';
        return next(error);
      }

      console.error(error);
      return next(error);
    });
};

//LOGIN:
module.exports.login = (request, response, next) => {
  const { email, password } = request.body || {};

  return User.findUserByCredentials(email, password)
    .then(user => {
      const token = jwt.sign({ _id: user._id }, jwtSecret, { expiresIn: '7d' });
      return response.status(200).send({ data: token });
    })
    .catch(error => {
      console.error(error);
      return next(error);
    })
}

//LIST ALL USERS:
module.exports.findAll = (request, response, next) => {
  return User.find()
    .then(allUsers => response.status(200).send({ data: allUsers }))
    .catch(error => {
      console.error(error);
      return next(error);
    });
};

//FINDS CURRENT USER DATA:
module.exports.getCurrentUserData = (request, response, next) => {
  return User.findById(request.user._id)
    .then(user => {
      if (!user) {
        const error = new Error('User not found!');
        error.statusCode = 404;
        return next(error);
      }

      return response.status(200).send({ data: user })
    })
    .catch(error => {
      if (error.name === 'CastError'){
        error.statusCode = 400;
        error.message = 'Invalid user ID!';
        return next(error);
      }

      console.error(error);
      return next(error);
    });
}

//FIND BY ID:
module.exports.findUserById = (request, response, next) => {
  const { id } = request.params;

  return User.findById(id)
    .then(user => {
      if (!user) {
        const error = new Error('User not found!');
        error.statusCode = 404;
        return next(error);
      }

      return response.status(200).send({ data: user })
    })
    .catch(error => {
      if (error.name === 'CastError'){
        error.statusCode = 400;
        error.message = 'Invalid user ID!';
        return next(error);
      }

      console.error(error);
      return next(error);
    });
};

//UPDATE - USER:
module.exports.updateUser = (request, response, next) => {
  const { email, name, about } = request.body || {};

  if ([email, name, about].every(value => value === undefined)) {
    const error = new Error('No supported fields provided for update!');
    error.statusCode = 400;
    return next(error);
  }

  return User.findByIdAndUpdate(
    request.user._id,
    { email: email, name: name, about: about },
    { returnDocument: 'after', runValidators: true }
  )
    .then(user => {
      if (!user) {
        const error = new Error('User not found!');
        error.statusCode = 404;
        return next(error);
      }

      return response.status(200).send({ data: user })
    })
    .catch(error => {
      if (error.name === 'CastError'){
        error.statusCode = 400;
        error.message = 'Invalid user ID!';
        return next(error);
      }

      if (error.name === 'ValidationError') {
        error.statusCode = 400;
        error.message = 'Invalid user data!';
        return next(error);
      }

      if (error.code === 11000) {
        error.statusCode = 409;
        error.message = 'The email already exists!';
        return next(error);
      }

      console.error(error);
      return next(error);
    });
};

//UPDATE - AVATAR:
module.exports.updateUserAvatar = (request, response, next) => {
  const { avatar } = request.body || {};

  if (!avatar) {
    const error = new Error('No link provided for update!');
    error.statusCode = 400;
    return next(error);
  }

  return User.findByIdAndUpdate(
    request.user._id,
    { avatar: avatar },
    { returnDocument: 'after', runValidators: true }
  )
    .then(user => {
      if (!user) {
        const error = new Error('User not found!');
        error.statusCode = 404;
        return next(error);
      }

      return response.status(200).send({ data: user })
    })
    .catch(error => {
      if (error.name === 'CastError'){
        error.statusCode = 400;
        error.message = 'Invalid user ID!';
        return next(error);
      }

      if (error.name === 'ValidationError') {
        error.statusCode = 400;
        error.message = 'Invalid user data!';
        return next(error);
      }

      console.error(error);
      return next(error);
    });
};

//DELETE:
module.exports.deleteUser = (request, response, next) => {
  return User.findByIdAndDelete(request.user._id)
    .then(user => {
      if (!user) {
        const error = new Error('User not found!');
        error.statusCode = 404;
        return next(error);
      }

      return response.status(200).send({ data: user })
    })
    .catch(error => {
      if (error.name === 'CastError'){
        error.statusCode = 400;
        error.message = 'Invalid user ID!';
        return next(error);
      }

      console.error(error);
      return next(error);
    });
};