const { Router } = require('express');
const { registro, login } = require('../controllers/auth.controller');
const { validateRegistro, validateLogin } = require('../middleware/validate.middleware');

const router = Router();

router.post('/registro', validateRegistro, registro);
router.post('/login', validateLogin, login);

module.exports = router;
