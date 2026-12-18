/*
 * USERS CONTROLLER:
*/
const User = require('../models/users');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//CREATE/REGISTER:
module.exports.createUser = (request, response) => {
  const { email, password, name, about, avatar } = request.body || {};

  //Checks password before hashing and saving:
  if (typeof password !== 'string' || password.length < 8) {
    return response.status(400).send({ message: 'Password must be at least 8 characteres!'});
  }

  bcrypt.hash(password, 10)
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
        return response.status(400).send({ message: 'Invalid user data!' });
      }

      if (error.code === 11000) {
        return response.status(409).send({ message: 'The email already exists!'});
      }

      console.error(error);
      return response.status(500).send({ message: 'An internal error has occurred!' });
    });
};

//LOGIN:
module.exports.login = (request, response) => {
  const { email, password } = request.body || {};

  return User.findUserByCredentials(email, password)
    .then(user => {
      const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
      return response.status(200).send({ data: token });
    })
    .catch(error => {
      console.log(error);

      if (error.statusCode === 401) {
        return response.status(401).send({ message: error.message});
      }

      return response.status(500).send({ message: 'An internal error has occurred!' });
    })
}

//LIST ALL USERS:
module.exports.findAll = (request, response) => {
  User.find()
    .then(allUsers => response.status(200).send({ data: allUsers }))
    .catch(error => {
      console.error(error);
      return response.status(500).send({ message: 'An internal error has occurred!' });
    });
};

//FINDS CURRENT USER DATA:
module.exports.getCurrentUserData = (request, response) => {
  User.findById(request.user._id)
    .then(user => (!user)
      ? response.status(404).send({ message: 'User not found!' })
      : response.status(200).send({ data: user })
    )
    .catch(error => {
      if (error.name === 'CastError'){
        return response.status(400).send({ message: 'Invalid user ID!' });
      }

      console.error(error);
      return response.status(500).send({ message: 'An internal error has occurred!' });
    });
}

//FIND BY ID:
module.exports.findUserById = (request, response) => {
  const { id } = request.params;

  User.findById(id)
    .then(user => (!user)
      ? response.status(404).send({ message: 'User not found!' })
      : response.status(200).send({ data: user })
    )
    .catch(error => {
      if (error.name === 'CastError'){
        return response.status(400).send({ message: 'Invalid user ID!' });
      }

      console.error(error);
      return response.status(500).send({ message: 'An internal error has occurred!' });
    });
};

//UPDATE - USER:
module.exports.updateUser = (request, response) => {
  const { email, name, about } = request.body || {};

  if ([email, name, about].every(value => value === undefined)) {
    return response.status(400).send({ message: 'No supported fields provided for update!' });
  }

  User.findByIdAndUpdate(
    request.user._id,
    { email: email, name: name, about: about },
    { returnDocument: 'after', runValidators: true }
  )
    .then(user => (!user)
      ? response.status(404).send({ message: 'User not found!' })
      : response.status(200).send({ data: user })
    )
    .catch(error => {
      if (error.name === 'CastError') {
        return response.status(400).send({ message: 'Invalid user id!' });
      }

      if (error.name === 'ValidationError') {
        return response.status(400).send({ message: 'Invalid user data!' });
      }

      if (error.code === 11000) {
        return response.status(409).send({ message: 'The email already exists!'});
      }

      console.error(error);
      return response.status(500).send({ message: 'An internal error has occurred!' });
    });
};

//UPDATE - AVATAR:
module.exports.updateUserAvatar = (request, response) => {
  const { avatar } = request.body || {};

  if (!avatar) {
    return response.status(400).send({ message: 'No link provided for update!' });
  }

  User.findByIdAndUpdate(
    request.user._id,
    { avatar: avatar },
    { returnDocument: 'after', runValidators: true }
  )
    .then(user => (!user)
      ? response.status(404).send({ message: 'User not found!' })
      : response.status(200).send({ data: user })
    )
    .catch(error => {
      if (error.name === 'CastError') {
        return response.status(400).send({ message: 'Invalid user id!' });
      }

      if (error.name === 'ValidationError') {
        return response.status(400).send({ message: 'Invalid user data!' });
      }

      console.error(error);
      return response.status(500).send({ message: 'An internal error has occurred!' });
    });
};

//DELETE:
module.exports.deleteUser = (request, response) => {
  User.findByIdAndDelete(request.user._id)
    .then(user => (!user)
      ? response.status(404).send({ message: 'User not found!' })
      : response.status(200).send({ data: user })
    )
    .catch(error => {
      if (error.name === 'CastError') {
        return response.status(400).send({ message: 'Invalid user ID!' });
      }

      console.error(error);
      return response.status(500).send({ message: 'An internal error has occurred!' });
    });
};