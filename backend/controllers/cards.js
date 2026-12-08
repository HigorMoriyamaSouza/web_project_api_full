/*
 * CARDS CONTROLLER:
*/
const Card = require('../models/cards');

//CREATE
module.exports.createCard = (request, response) => {
  const { name, link } = request.body || {};
  const owner = request.user._id;

  Card.create({ name, link, owner })
    .then(card => response.status(201).send({ data: card }))
    .catch(error => (error.name === 'ValidationError')
      ? response.status(400).send({ message: 'Invalid card data!' })
      : response.status(500).send({ message: 'An internal error has occurred!' }) && console.log(`Error: ${error}`)
    );
}

//LIST ALL:
module.exports.listCards = (request, response) => {
  Card.find()
    .then(allCards => response.status(200).send({ data: allCards }))
    .catch(error => response.status(500).send({ message: 'An internal error has occurred!' }) && console.log(error));
}

//CARD LIKE:
module.exports.likeCard = (request, response) => {
  Card.findByIdAndUpdate(
    request.params.id,
    { $addToSet: { likes: request.user._id } },
    { new: true }
  )
    .then(card => (!card)
      ? response.status(404).send({ message: 'Card not found!'})
      : response.status(200).send({ data: card })
    )
    .catch(error => (error.name === 'CastError')
      ? response.status(400).send({ message: 'Invalid card ID!' })
      : response.status(500).send({ message: 'An internal error has occurred!'}) && console.log(error)
    );
}

//CARD DISLIKE:
module.exports.dislikeCard = (request, response) => {
  Card.findByIdAndUpdate(
    request.params.id,
    { $pull: { likes: request.user._id } },
    { new: true }
  )
    .then(card => (!card)
      ? response.status(404).send({ message: 'Card not found!'})
      : response.status(200).send({ data: card })
    )
    .catch(error => (error.name === 'CastError')
      ? response.status(400).send({ message: 'Invalid card ID!' })
      : response.status(500).send({ message: 'An internal error has occurred!'}) && console.log(error)
    );
}

//DELETE:
module.exports.deleteCard = (request, response) => {
  const { id } = request.params;

  Card.findByIdAndDelete(id)
    .then(card => (!card)
      ? response.status(404).send({ message: 'Card not found!'})
      : response.status(200).send({ data: card })
    )
    .catch(error => (error.name === 'CastError')
      ? response.status(400).send({ message: 'Invalid card ID!' })
      : response.status(500).send({ message: 'An internal error has occurred!'}) && console.log(error)
    );
}