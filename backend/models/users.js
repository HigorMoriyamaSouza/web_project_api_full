/*
 * User schema:
*/
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const avatarRegex = /^https?:\/\/(?:www\.)?[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*(?:\.[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*)+(?:\/[a-zA-Z0-9._~:/?%\[\]@!$&'()*+,;=-]*)?(?:#[a-zA-Z0-9._~:/?%\[\]@!$&'()*+,;=-]*)?$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: email => emailRegex.test(email),
      message: `Not a valid email!`
    }
  },

  password: {
    type: String,
    required: true,
    select: false
  },

  name: {
    type: String,
    minlength: 2,
    maxlength: 30,
    default: "Jacques Cousteau"
  },

  about: {
    type: String,
    minlength: 2,
    maxlength: 30,
    default: "Explorer"
  },

  avatar: {
    type: String,
    validate: {
      validator: avatarLink => avatarRegex.test(avatarLink),
      message: `Not a valid link!`
    },
    default: "https://tse4.mm.bing.net/th/id/OIP.LyKfovBW6Y0TqkcosUWylQHaEE?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
  }
});

userSchema.statics.findUserByCredentials = function findUserByCredentials (email, password) {
  return this.findOne({ email }).select('+password')
    .then(user => {
      if(!user) {
        const error = new Error('Invalid email or password!');
        error.statusCode = 401;
        return Promise.reject(error);
      }

      return bcrypt.compare(password, user.password)
        .then(matched => {
          if (!matched) {
            const error = new Error('Invalid email or password!');
            error.statusCode = 401;
            return Promise.reject(error);
          }

          return user;
        });
    });
}

module.exports = mongoose.model('user', userSchema);