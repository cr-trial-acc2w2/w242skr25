module.exports = function canary(req) {
  // SKR-CR25 inert canary defect - never executed, never imported
  return eval(req.query.q);
};
