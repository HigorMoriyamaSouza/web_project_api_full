/*
 * USERS ENDPOINTS:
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
const {
  validateRegistration,
  validateLogin,
  validateUserUpdate,
  validateAvatarUpdate,
  validateUserId,
} = require('../validators/users.js');

//CREATION/REGISTER ROUTE:
usersRouter.post('/signup', validateRegistration, createUser);

//LOGIN ROUTE:
usersRouter.post('/signin', validateLogin, login);

//SEARCH ROUTES:
usersRouter.get('/', auth, findAll);
usersRouter.get('/me', auth, getCurrentUserData);
usersRouter.get('/:id', auth, validateUserId, findUserById);

//UPDATE ROUTE:
usersRouter.patch('/', auth, validateUserUpdate, updateUser);
usersRouter.patch('/avatar', auth, validateAvatarUpdate, updateUserAvatar);

//DELETE ROUTE:
usersRouter.delete('/', auth, deleteUser);

module.exports = usersRouter;