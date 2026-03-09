const express = require('express');
const { getData } = require('../controllers/userManage');
const router = express.Router();


router.get('/', getData)

module.exports= router