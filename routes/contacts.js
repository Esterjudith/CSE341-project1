const router = require('express').Router();
const contactController = require('../controllers/contactController')

router.get('/', contactController.getAllContacts);
router.post('/', contactController.createContact);
router.post('/seed', contactController.seedData);
router.get('/:id', contactController.getContactId);
router.put('/:id',contactController.updateContact);
router.delete('/:id', contactController.deleteContact);

module.exports = router;

