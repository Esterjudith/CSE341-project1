const router = require('express').Router();
const contactController = require('../controllers/contactController')

router.get('/', contactController.getAllContacts);
router.post('/', contactController.createContact);
router.get('/:id', contactController.getContactId);
router.post('/seed', contactController.seedData);

module.exports = router;

