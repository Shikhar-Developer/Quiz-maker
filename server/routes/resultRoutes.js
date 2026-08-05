const express = require('express');
const router = express.Router();
const { submitQuiz, getResultById } = require('../controllers/resultController');

router.post('/:quizId', submitQuiz);
router.get('/:id', getResultById);

module.exports = router;