/*
 * CARDS CONTROLLER:
*/
const Card = require('../models/cards');

//CREATE
module.exports.createCard = (request, response, next) => {
  const { name, link } = request.body || {};

  return Card.create({ name, link, owner: request.user._id })
    .then(card => response.status(201).send({ data: card }))
    .catch(error => {
      if (error.name === 'ValidationError') {
        error.statusCode = 400;
        error.message = 'Invalid card data!';
        return next(error);
      }

      console.error(error);
      return next(error);
    });
}

//LIST ALL:
module.exports.listCards = (request, response, next) => {
  return Card.find({ owner: request.user._id })
    .then(allCards => response.status(200).send({ data: allCards }))
    .catch(error => {
      console.error(error);
      return next(error);
    });
}

//CARD LIKE:
module.exports.likeCard = (request, response, next) => {
  const cardId = request.params.id;
  const userId = request.user._id;

  return Card.findByIdAndUpdate(
    cardId,
    { $addToSet: { likes: userId } },
    { new: true }
  )
    .then(card => {
      if (!card) {
        const error = new Error('Card not found!');
        error.statusCode = 404;
        return next(error);
      }

      return response.status(200).send({ data: card })
    })
    .catch(error => {
      if (error.name === 'CastError'){
        error.statusCode = 400;
        error.message = 'Invalid card ID!';
        return next(error);
      }

      console.error(error);
      return next(error);
    });
}

//CARD DISLIKE:
module.exports.dislikeCard = (request, response, next) => {
  const cardId = request.params.id;
  const userId = request.user._id;

  return Card.findByIdAndUpdate(
    cardId,
    { $pull: { likes: userId } },
    { new: true }
  )
    .then(card => {
      if (!card) {
        const error = new Error('Card not found!');
        error.statusCode = 404;
        return next(error);
      }

      return response.status(200).send({ data: card })
    })
    .catch(error => {
      if (error.name === 'CastError'){
        error.statusCode = 400;
        error.message = 'Invalid card ID!';
        return next(error);
      }

      console.error(error);
      return next(error);
    });
}

//DELETE:
module.exports.deleteCard = (request, response, next) => {
  const cardId = request.params.id;
  const userId = request.user._id;

  return Card.findById(cardId)
    .then(card => {
      if (!card) {
        const error = new Error('Card not found!');
        error.statusCode = 404;
        return next(error);
      }

      if (!card.owner.equals(userId)) {
        const error = new Error('You are not allowed to delete this card!');
        error.statusCode = 403;
        return next(error);
      }

      return Card.deleteOne({ _id: cardId })
        .then(() => response.status(200).send({ message: 'Card successfully deleted!' }));
    })
    .catch(error => {
      if (error.name === 'CastError'){
        error.statusCode = 400;
        error.message = 'Invalid card ID!';
        return next(error);
      }

      console.error(error);
      return next(error);
    });
}