const express = require('express');
const mongoose = require('mongoose');
const { PORT = 3000 } = process.env;
const app = express();

app.use(express.json());

/*
 * Temporary user authentication:
*/
app.use((request, response, next) => {
  request.user = {
    _id: '6af349e97e0b383da547d63d'
  };

  next();
});

/*
 * Routers configuration:
*/
const cardsRouter = require('./routes/cards.js');
const usersRouter = require('./routes/users.js');
app.use('/cards', cardsRouter);
app.use('/users', usersRouter);

/*
 * Handles requests to inexistent routes:
*/
app.use((request, response) => response.status(404).json({ message: 'Request not found!' }));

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