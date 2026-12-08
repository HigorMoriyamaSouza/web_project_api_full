/*
 * Cards schema:
*/
const mongoose = require('mongoose');

const imageLinkRegex = /^https?:\/\/(?:www\.)?[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*(?:\.[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*)+(?:\/[a-zA-Z0-9._~:/?%\[\]@!$&'()*+,;=-]*)?(?:#[a-zA-Z0-9._~:/?%\[\]@!$&'()*+,;=-]*)?$/;

const cardSchema = new mongoose.Schema({
    name: {
      type: String,
      required: true,
      minLength: 2,
      maxLength: 30
    },

    link: {
      type: String,
      required: true,
      validate: {
        validator: imageLink => imageLinkRegex.test(imageLink),
        message: 'Not a valid link!'
      }
    },

    owner: {
      type: mongoose.ObjectId,
      required: true,
    },

    likes: [{
      type: mongoose.ObjectId,
      default: []
    }],

    createdAt: {
      type: Date,
      default: Date.now
    }
});

module.exports = mongoose.model('card', cardSchema);