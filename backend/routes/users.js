/*
 * USER ENDPOINTS:
*/
const { createUser, findUserById, findAll, updateUser, deleteUser } = require('../controllers/users');

//Router configuration:
const usersRouter = require('express').Router();


//CREATION ROUTE:
usersRouter.post('/', createUser);

//SEARCH ROUTES:
usersRouter.get('/', findAll);
usersRouter.get('/:id', findUserById);

//UPDATE ROUTE:
usersRouter.patch('/:id', updateUser);
usersRouter.patch('/avatar/:id', updateUser);

//DELETE ROUTE:
usersRouter.delete('/:id', deleteUser);

module.exports = usersRouter;