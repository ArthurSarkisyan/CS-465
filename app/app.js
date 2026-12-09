require('dotenv').config();
const express = require('express');
require('./app_api/models/db');
const path = require('path');
const hbs = require('hbs');
const passport = require('passport');

// Load Passport authentication configuration
require('./app_api/config/passport');

const app = express();
const PORT = 3000;

// Enable parsing of JSON and URL-encoded request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set up the Handlebars template engine
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Register the Handlebars partials
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// Configure CORS for the Angular application
app.use('/api', (req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

// Initialize Passport authentication
app.use(passport.initialize());

// Import the website routes
const indexRouter = require('./app_server/routes/index');
const apiRouter = require('./app_api/routes/index');

// Register the homepage and travel routes
app.use('/', indexRouter);
app.use('/api', apiRouter);

// Serve static files such as CSS, images, and other HTML pages
app.use(express.static(path.join(__dirname, 'public')));

// Handle unauthorized JWT requests
app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({
      message: err.message
    });
  }

  next(err);
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`Travlr Getaways server running at http://localhost:${PORT}`);
});