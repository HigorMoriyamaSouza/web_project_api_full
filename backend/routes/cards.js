/*
 * CARDS ENDPOINTS:
*/
const { createCard, listCards, likeCard, dislikeCard, deleteCard } = require('../controllers/cards');

//Router configuration:
const cardsRouter = require('express').Router();

//CREATION ROUTE:
cardsRouter.post('/', createCard);

//SEARCH ROUTE:
cardsRouter.get('/', listCards);

//CARD LIKE ROUTE:
cardsRouter.put('/:id/likes', likeCard);

//CARD DISLIKE ROUTE:
cardsRouter.delete('/:id/likes', dislikeCard);

//DELETE ROUTE:
cardsRouter.delete('/:id', deleteCard);

module.exports = cardsRouter;