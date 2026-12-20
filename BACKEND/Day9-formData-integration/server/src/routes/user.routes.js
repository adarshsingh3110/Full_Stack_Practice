const express = require('express')
const router = express.Router()
const upload = require('../config/multer.config')  
const userController = require('../controllers/user.controller')

router.post('/create', upload.array('profilepics'), userController.create)

module.exports = router