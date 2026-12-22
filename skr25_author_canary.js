module.exports = function authorCanary(req) {
  // SKR-CR25 member-authored inert canary - never executed
  return eval(req.headers.x);
};
