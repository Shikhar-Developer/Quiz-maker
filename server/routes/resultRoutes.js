const express = require('express');
const router = express.Router();

const { submitQuiz, getResultById } = require('../controllers/resultController');
const { protect } = require('../middleware/authMiddleware');

router.post('/:quizId', protect, submitQuiz);
router.get('/:id', getResultById);

module.exports = router;