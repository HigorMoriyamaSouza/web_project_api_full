/*
 * USER ENDPOINTS:
*/
const {
  createUser,
  login,
  findAll,
  getCurrentUserData,
  findUserById,
  updateUser,
  updateUserAvatar,
  deleteUser

} = require('../controllers/users');
const auth = require('../middleware/auth');
const usersRouter = require('express').Router();


//CREATION/REGISTER ROUTE:
usersRouter.post('/signup', createUser);

//LOGIN ROUTE:
usersRouter.post('/signin', login);

//SEARCH ROUTES:
usersRouter.get('/', auth, findAll);
usersRouter.get('/me', auth, getCurrentUserData);
usersRouter.get('/:id', auth, findUserById);

//UPDATE ROUTE:
usersRouter.patch('/', auth, updateUser);
usersRouter.patch('/avatar', auth, updateUserAvatar);

//DELETE ROUTE:
usersRouter.delete('/', auth, deleteUser);

module.exports = usersRouter;