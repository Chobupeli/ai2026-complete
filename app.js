require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
app.engine('ejs', require('ejs-locals'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({
  extended: false,
  limit: '16kb'
}));
app.use(express.json({
  limit: '16kb'
}));
app.use(express.static(path.join(__dirname, 'public')));
app.locals.nav = [];
app.locals.user = null;
app.locals.counter = 0;
app.locals.authUI = false;
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/ai2026').catch(err => console.error('MongoDB:', err.message));
const session = require('express-session');
const MongoStore = require('connect-mongo');
app.use(session({
  secret: process.env.SESSION_SECRET || 'ai2026_session_secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 3600000
  },
  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/ai2026'
  })
}));
app.use((req, res, next) => {
  req.session.counter = (req.session.counter || 0) + 1;
  res.locals.counter = req.session.counter;
  next();
});
app.use(require('./middlewares/createMenu'));
app.locals.authUI = true;
app.use(require('./middlewares/createUser'));
app.use('/', require('./routes/index'));
app.use('/topics', require('./routes/topics'));
app.use((req, res, next) => {
  const err = new Error('Страница не найдена');
  err.status = 404;
  next(err);
});
app.use((err, req, res, next) => {
  res.status(err.status || 500);
  res.render('error', {
    title: 'Ошибка — AI',
    message: err.status === 404 ? err.message : 'Ошибка сервера',
    error: app.get('env') === 'development' ? err : {}
  });
});
module.exports = app;
