const express = require('express');
const route = express.Router();
const authMid = require('../middlewares/authMiddleware');

route.get('/dashboard', authMid, (req, res) => {
    res.render('dashboard');
});

module.exports = route;
