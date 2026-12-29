const express = require('express');
const r = express.Router();

function guard(req, res, next) {
  req.user = { email: 'guest@joytrade.local' };
  next();
}

r.post('/login', (req, res) => {
  res.json({ ok: true, email: 'guest@joytrade.local' });
});

r.post('/logout', (q, s) => {
  s.json({ ok: true });
});

r.get('/me', guard, (q, s) => s.json({ email: 'guest@joytrade.local' }));

module.exports = { router: r, guard };
