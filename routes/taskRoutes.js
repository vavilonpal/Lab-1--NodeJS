const express = require('express');
const TaskController = require('../controller/taskController');
const AboutController = require('../controller/aboutController');
const router = express.Router();

router.get('/', TaskController.list);
router.get('/new', TaskController.showForm);
router.post('/new', TaskController.create);
router.post('/:id/toggle', TaskController.toggle);
router.post('/:id/delete', TaskController.delete);
router.get('/about', AboutController.about);

module.exports = router;