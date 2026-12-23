const {
  NODE_ENV = 'development',
  JWT_SECRET,
} = process.env;

if (NODE_ENV === 'production' && !JWT_SECRET) {
  throw new Error('JWT_SECRET is required in production!');
}

const jwtSecret = JWT_SECRET || 'dev-only-secret';

module.exports = {
  NODE_ENV,
  jwtSecret,
};