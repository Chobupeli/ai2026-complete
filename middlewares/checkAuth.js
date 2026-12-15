module.exports = (req, res, next) => {
  if (!req.session || !req.session.userid) {
    return res.redirect('/logreg');
  }
  next();
};