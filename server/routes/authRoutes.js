const express = require('express');
const router = express.Router();
const cors = require('cors');
const { test, handleUserRegistration, handleUserLogin, getProfile } = require('../controllers/authController');

////middlewares
router.use(cors({
    credentials: true,
    origin: 'http://localhost:3000'
}))

router.get('/', test)

router.post('/register', handleUserRegistration)
router.post('/login', handleUserLogin)
router.get('/profile', getProfile)

module.exports = router;