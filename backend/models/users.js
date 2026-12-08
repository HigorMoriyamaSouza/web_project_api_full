/*
 * User schema:
*/
const mongoose = require('mongoose');

const avatarRegex = /^https?:\/\/(?:www\.)?[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*(?:\.[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*)+(?:\/[a-zA-Z0-9._~:/?%\[\]@!$&'()*+,;=-]*)?(?:#[a-zA-Z0-9._~:/?%\[\]@!$&'()*+,;=-]*)?$/;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30
  },

  about: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 30
  },

  avatar: {
    type: String,
    required: true,
    validate: {
      validator: avatarLink => avatarRegex.test(avatarLink),
      message: `Not a valid link!`
    }
  }
});

module.exports = mongoose.model('user', userSchema);