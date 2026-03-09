const express = require('express');
const { getUsers } = require('../controllers/userManage');
const router = express.Router();


router.post('/', getUsers)

module.exports= router