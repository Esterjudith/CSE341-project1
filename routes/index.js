const route = require('express').Router();
const indexController = require('../controllers/indexController');

route.use('/', require('./swagger'));
route.use('/contacts', require('./contacts'))
route.get('/', indexController.getAll)

module.exports = route;