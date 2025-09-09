const route = require('express').Router();
const indexController = require('../controllers/indexController');

route.get('/', indexController.getAll)

module.exports = route;