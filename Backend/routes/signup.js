const express = require('express');
const router = express.Router();
const {postUsers}= require('../controllers/userManage')

router.post('/', postUsers)

module.exports= router