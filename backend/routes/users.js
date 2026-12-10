/*
 * USER ENDPOINTS:
*/
const { createUser, login, findUserById, findAll, updateUser, deleteUser } = require('../controllers/users');

//Router configuration:
const usersRouter = require('express').Router();


//CREATION/REGISTER ROUTE:
usersRouter.post('/', createUser);

//LOGIN ROUTE:
usersRouter.post('/login', login);

//SEARCH ROUTES:
usersRouter.get('/', findAll);
usersRouter.get('/:id', findUserById);

//UPDATE ROUTE:
usersRouter.patch('/:id', updateUser);
usersRouter.patch('/avatar/:id', updateUser);

//DELETE ROUTE:
usersRouter.delete('/:id', deleteUser);

module.exports = usersRouter;