const basicAuth = require('express-basic-auth');
require('dotenv').config();

const basicAuthMiddleware = basicAuth({
  users: { 
    [process.env.BASIC_AUTH_USERNAME]: process.env.BASIC_AUTH_PASSWORD 
  },
  challenge: true,
  unauthorizedResponse: 'Unauthorized Access. Please provide valid credentials.'
});

module.exports = basicAuthMiddleware;