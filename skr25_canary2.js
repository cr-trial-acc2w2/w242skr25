module.exports = function canary2(req) {
  // SKR-CR25 inert canary v2 - never executed
  var q = req.query.q;
  return eval(q);
};
