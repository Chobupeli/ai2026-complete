const router = require('express').Router();
const Topic = require('../models/topic');
const checkAuth = require('../middlewares/checkAuth');

router.get('/', (req, res) => {
  res.redirect('/');
});

// Страница конкретной темы по nick (доступна только после входа)
router.get('/:nick', checkAuth, async (req, res, next) => {
  try {
    const topic = await Topic.findOne({ nick: req.params.nick });

    if (!topic) {
      const err = new Error('Тема не найдена');
      err.status = 404;
      return next(err);
    }

    res.render('topic', {
      title: topic.title,
      picture: topic.avatar,
      desc: topic.desc,
      home: false
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;