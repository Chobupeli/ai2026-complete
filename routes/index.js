const router = require('express').Router();
const User = require('../models/user');

// Главная страница: ставим cookie приветствия и рендерим index.ejs
router.get('/', (req, res) => {
  res.cookie('greeting', 'Hello AI', {
    maxAge: 60 * 60 * 1000,
    httpOnly: true,
    sameSite: 'lax'
  });

  res.render('index', {
    title: 'AI — учебный сайт',
    home: true
  });
});

// Редиректы со старых коротких адресов на разделы /topics/:nick
router.get('/vision', (req, res) => res.redirect('/topics/vision'));
router.get('/patterns', (req, res) => res.redirect('/topics/patterns'));
router.get('/actions', (req, res) => res.redirect('/topics/actions'));
router.get('/text', (req, res) => res.redirect('/topics/text'));

// Страница входа и регистрации
router.get('/logreg', (req, res) => {
  res.render('logreg', {
    title: 'Вход и регистрация',
    home: false,
    error: null
  });
});

// Обработка формы входа или регистрации
router.post('/logreg', async (req, res, next) => {
  try {
    const username = (req.body.username || '').trim();
    const password = req.body.password || '';
    const mode = req.body.mode;

    if (username.length < 3 || username.length > 40 || password.length < 6 || password.length > 128) {
      return res.status(400).render('logreg', {
        title: 'Вход и регистрация',
        home: false,
        error: 'Логин должен быть от 3 до 40 символов, пароль — от 6 символов.'
      });
    }

    const existingUser = await User.findOne({ username });

    if (mode === 'register') {
      if (existingUser) {
        return res.status(409).render('logreg', {
          title: 'Регистрация',
          home: false,
          error: 'Пользователь с таким логином уже существует.'
        });
      }

      const newUser = new User({ username });
      newUser.setPassword(password);
      await newUser.save();

      req.session.userid = newUser._id.toString();
      return res.redirect('/');
    }

    if (mode === 'login') {
      if (!existingUser || !existingUser.checkPassword(password)) {
        return res.status(401).render('logreg', {
          title: 'Вход',
          home: false,
          error: 'Неверный логин или пароль.'
        });
      }

      req.session.userid = existingUser._id.toString();
      return res.redirect('/');
    }

    return res.status(400).send('Некорректный запрос');
  } catch (err) {
    return next(err);
  }
});

// Выход из аккаунта и удаление сессии
router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      return next(err);
    }
    res.redirect('/');
  });
});

module.exports = router;