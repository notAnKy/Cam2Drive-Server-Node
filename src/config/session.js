const session = require('express-session');

module.exports = {
  sessionConfig: session({
    secret: 'your-secret-key',  // Use a secret key for session signing
    resave: false,
    saveUninitialized: true,
    cookie: {
      secure: false, // Set to true for HTTPS, false for local development (HTTP)
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    },
  }),
};
