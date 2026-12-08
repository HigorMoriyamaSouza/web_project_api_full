/*
 * USERS CONTROLLER:
*/
const User = require('../models/users');

//CREATE:
module.exports.createUser = (request, response) => {
  const { name, about, avatar } = request.body || {};

  User.create({ name, about, avatar })
    .then(user => response.status(201).send({ data: user }))
    .catch(error => (error.name === 'ValidationError')
      ? response.status(400).send({ message: 'Invalid user data!' })
      : response.status(500).send({ message: 'An internal error has occurred!' }) && console.log(error)
    );
}

//LIST ALL USERS:
module.exports.findAll = (request, response) => {
  User.find()
    .then(allUsers => response.status(200).send({ data: allUsers }))
    .catch(error => response.status(500).send({ message: 'An internal error has occurred!' }) && console.log(error));
}

//FIND BY ID:
module.exports.findUserById = (request, response) => {
  const { id } = request.params;

  User.findById(id)
    .then(user => (!user)
      ? response.status(404).send({ message: 'User not found!' })
      : response.status(200).send({ data: user })
    )
    .catch(error => (error.name === 'CastError')
      ? response.status(400).send({ message: 'Invalid user ID!' })
      : response.status(500).send({ message: 'An internal error has occurred!' }) && console.log(error)
    );
}

//UPDATE:
module.exports.updateUser = (request, response) => {
  const { name, about, avatar } = request.body || {};

  if ([name, about, avatar].every(value => value === undefined)) {
    return response.status(400).send({ message: 'No supported fields provided for update!' });
  }

  User.findByIdAndUpdate(
    request.params.id,
    { name: name, about: about, avatar: avatar },
    { returnDocument: 'after', runValidators: true }
  )
    .then(user => (!user)
      ? response.status(404).send({ message: 'User not found!' })
      : response.status(200).send({ data: user })
    )
    .catch(error => (error.name === 'CastError' || error.name === 'ValidationError')
      ? response.status(400).send({ message: 'Invalid user data!' })
      : response.status(500).send({ message: 'An internal error has occurred!' }) && console.log(error)
    );
}

//DELETE:
module.exports.deleteUser = (request, response) => {
  User.findByIdAndDelete(request.params.id)
    .then(user => (!user)
      ? response.status(404).send({ message: 'User not found!' })
      : response.status(200).send({ data: user })
    )
    .catch(error => (error.name === 'CastError')
      ? response.status(400).send({ message: 'Invalid user ID!' })
      : response.status(500).send({ message: 'An internal error has occurred!' }) && console.log(error)
    );
}