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
router.post('/logreg', (req, res) => {
  res.render('logreg', {
    title: 'Форма принята',
    home: false,
    error: 'Форма получена. Вход появится на следующем этапе.'
  });
});
module.exports = router;
