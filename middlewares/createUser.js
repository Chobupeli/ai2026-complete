const User = require('../models/user');

module.exports = async (req, res, next) => {
  res.locals.user = null;

  if (!req.session || !req.session.userid) {
    return next();
  }

  try {
    const currentUser = await User.findById(req.session.userid).select('username').lean();
    if (currentUser) {
      res.locals.user = currentUser;
    } else {
      delete req.session.userid;
    }
    next();
  } catch (err) {
    next(err);
  }
};