/*
 * Environment variables loading:
*/
require('dotenv').config();
const { requestLogger, errorLogger } = require('./middleware/logger');
const { errors } = require('celebrate');
const errorHandler = require('./middleware/errorHandler.js');
const auth = require('./middleware/auth.js');
const express = require('express');
const mongoose = require('mongoose');
const { PORT = 3000 } = process.env;
const cors = require('cors');
const app = express();

/*
 * Checks .env file:
*/
if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET environment variable is missing!');
  process.exit(1);
}

/*
 * Request Logging:
*/
app.use(requestLogger);

/*
 * Parse JSON requests:
*/
app.use(express.json());

/*
 * CORS configuration:
*/
app.use(cors({
  origin: 'http://localhost:5173',
}));


/*
 * Routers configuration:
*/
app.use('/users', require('./routes/users.js'));
app.use('/cards', auth, require('./routes/cards.js'));

/*
 * Handles requests to inexistent routes:
*/
app.use((request, response, next) => {
  const error = new Error('Request not found!');
  error.statusCode = 404;
  return next(error);
});

/*
 * Log errors
*/
app.use(errorLogger);

/*
 * Handles errors responses:
*/
app.use(errors());
app.use(errorHandler);

/*
 * Database conection:
*/
mongoose.connect('mongodb://localhost:27017/aroundb')
  .then(() => {
    console.log('MongoDB connection established!');

    /*
     * Express start:
    */
    app.listen(PORT, () => console.log(`App listening at port: ${PORT}`));
  })
  .catch(error => {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  });