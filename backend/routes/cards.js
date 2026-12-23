/*
 * CARDS ENDPOINTS:
*/
const { createCard, listCards, likeCard, dislikeCard, deleteCard } = require('../controllers/cards');
const { validateCardCreation, validateCardId } = require('../validators/cards');

//Router configuration:
const cardsRouter = require('express').Router();

//CREATION ROUTE:
cardsRouter.post('/', validateCardCreation, createCard);

//SEARCH ROUTE:
cardsRouter.get('/', listCards);

//CARD LIKE ROUTE:
cardsRouter.put('/:id/likes', validateCardId, likeCard);

//CARD DISLIKE ROUTE:
cardsRouter.delete('/:id/likes', validateCardId, dislikeCard);

//DELETE ROUTE:
cardsRouter.delete('/:id', validateCardId, deleteCard);

module.exports = cardsRouter;