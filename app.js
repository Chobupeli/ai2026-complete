require('dotenv').config();

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const ejsLocals = require('ejs-locals');

const createMenu = require('./middlewares/createMenu');
const createUser = require('./middlewares/createUser');
const indexRouter = require('./routes/index');
const topicsRouter = require('./routes/topics');

const app = express();
const mongoUrl = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/ai2026';

// Настройка шаблонизатора ejs-locals
app.engine('ejs', ejsLocals);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Разбор тела запросов и статика
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Глобальные значения по умолчанию для шаблонов
app.locals.nav = [];
app.locals.user = null;
app.locals.counter = 0;

// Подключение к MongoDB
mongoose.connect(mongoUrl).catch((err) => {
  console.error('Ошибка подключения к MongoDB:', err.message);
});

// Настройка сессий с хранением в MongoDB
app.use(session({
  secret: process.env.SESSION_SECRET || 'ai2026_session_secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 1000
  },
  store: MongoStore.create({ mongoUrl })
}));

// Счётчик посещений страниц в текущей сессии
app.use((req, res, next) => {
  req.session.counter = (req.session.counter || 0) + 1;
  res.locals.counter = req.session.counter;
  next();
});

// Middleware для меню и текущего пользователя
app.use(createMenu);
app.use(createUser);

// Основные маршруты
app.use('/', indexRouter);
app.use('/topics', topicsRouter);

// Обработка 404
app.use((req, res, next) => {
  const err = new Error('Страница не найдена');
  err.status = 404;
  next(err);
});

// Общий обработчик ошибок
app.use((err, req, res, next) => {
  res.status(err.status || 500);
  res.render('error', {
    title: 'Ошибка — AI',
    message: err.status === 404 ? err.message : 'Ошибка сервера',
    error: app.get('env') === 'development' ? err : {}
  });
});

module.exports = app;