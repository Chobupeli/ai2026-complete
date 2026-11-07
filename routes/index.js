const router = require('express').Router();
router.get('/', (req, res) => {
  res.cookie('greeting', 'Hello AI', {
    sameSite: 'lax',
    httpOnly: true,
    maxAge: 3600000
  });
  res.render('index', {
    title: 'AI — интерактивный гид',
    home: true
  });
});
router.get('/vision', (req, res) => res.redirect('/topics/vision'));
router.get('/patterns', (req, res) => res.redirect('/topics/patterns'));
router.get('/actions', (req, res) => res.redirect('/topics/actions'));
router.get('/text', (req, res) => res.redirect('/topics/text'));
router.get('/logreg', (req, res) => res.render('logreg', {
  title: 'Вход и регистрация',
  home: false,
  error: null
}));
const User = require('../models/user');
router.post('/logreg', async (req, res, next) => {
  try {
    const username = String(req.body.username || '').trim();
    const password = String(req.body.password || '');
    const mode = req.body.mode;
    if (!/^[\p{L}\p{N}_-]{3,40}$/u.test(username) || password.length < 8 || password.length > 128) {
      return res.status(400).render('logreg', {
        title: 'Вход и регистрация',
        home: false,
        error: 'Логин: 3–40 букв, цифр, _ или -. Пароль: 8–128 символов.'
      });
    }
    let user = await User.findOne({
      username
    });
    if (mode === 'register') {
      if (user) return res.status(409).render('logreg', {
        title: 'Регистрация',
        home: false,
        error: 'Такой логин уже занят.'
      });
      user = new User({
        username
      });
      user.setPassword(password);
      await user.save();
    } else if (mode === 'login') {
      if (!user || !user.checkPassword(password)) return res.status(401).render('logreg', {
        title: 'Вход',
        home: false,
        error: 'Неверный логин или пароль.'
      });
    } else {
      return res.sendStatus(400);
    }
    req.session.regenerate(err => {
      if (err) return next(err);
      req.session.userid = user.id;
      req.session.save(err => err ? next(err) : res.redirect('/'));
    });
  } catch (err) {
    if (err.code === 11000) return res.status(409).render('logreg', {
      title: 'Регистрация',
      home: false,
      error: 'Такой логин уже занят.'
    });
    next(err);
  }
});
router.post('/logout', (req, res, next) => {
  req.session.destroy(err => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});
module.exports = router;
