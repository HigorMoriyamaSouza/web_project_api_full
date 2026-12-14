/*
 * CARDS CONTROLLER:
*/
const Card = require('../models/cards');

//CREATE
module.exports.createCard = (request, response) => {
  const { name, link } = request.body || {};

  Card.create({ name, link, owner: request.user._id })
    .then(card => response.status(201).send({ data: card }))
    .catch(error => {
      if (error.name === 'ValidationError') {
        return response.status(400).send({ message: 'Invalid card data!' });
      }

      console.error(`Error: ${error}`);
      return response.status(500).send({ message: 'An internal error has occurred!' });
    });
}

//LIST ALL:
module.exports.listCards = (request, response) => {
  Card.find({ owner: request.user._id })
    .then(allCards => response.status(200).send({ data: allCards }))
    .catch(error => {
      console.error(error);
      return response.status(500).send({ message: 'An internal error has occurred!' });
    });
}

//CARD LIKE:
module.exports.likeCard = (request, response) => {
  const cardId = request.params.id;
  const userId = request.user._id;

  Card.findByIdAndUpdate(
    cardId,
    { $addToSet: { likes: userId } },
    { new: true }
  )
    .then(card => (!card)
      ? response.status(404).send({ message: 'Card not found!'})
      : response.status(200).send({ data: card })
    )
    .catch(error => {
      if (error.name === 'CastError') {
        return response.status(400).send({ message: 'Invalid card ID!' });
      }

      console.error(error);
      return response.status(500).send({ message: 'An internal error has occurred!'});
    });
}

//CARD DISLIKE:
module.exports.dislikeCard = (request, response) => {
  const cardId = request.params.id;
  const userId = request.user._id;

  Card.findByIdAndUpdate(
    cardId,
    { $pull: { likes: userId } },
    { new: true }
  )
    .then(card => (!card)
      ? response.status(404).send({ message: 'Card not found!'})
      : response.status(200).send({ data: card })
    )
    .catch(error => {
      if (error.name === 'CastError') {
        return response.status(400).send({ message: 'Invalid card ID!' });
      }

      console.error(error);
      return response.status(500).send({ message: 'An internal error has occurred!'});
    });
}

//DELETE:
module.exports.deleteCard = (request, response) => {
  const cardId = request.params.id;
  const userId = request.user._id;

  Card.findById(cardId)
    .then(card => {
      if (!card) {
        return response.status(404).send({ message: 'Card not found!'});
      }

      if (!card.owner.equals(userId)) {
        return response.status(403).send({ message: 'You are not allowed to delete this card!' });
      }

      return Card.deleteOne({ _id: cardId })
        .then(() => response.status(200).send({ message: 'Card successfully deleted!' }));
    })
    .catch(error => {
      if (error.name === 'CastError') {
        return response.status(400).send({ message: 'Invalid card ID!' });
      }

      console.error(error);
      return response.status(500).send({ message: 'An internal error has occurred!'});
    });
}