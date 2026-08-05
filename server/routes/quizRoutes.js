const express = require('express');
const router = express.Router();
const { createQuiz, getQuizzes, getQuizById } = require('../controllers/quizController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createQuiz);   // only logged-in users can create a quiz
router.get('/', getQuizzes);             // anyone can browse quizzes
router.get('/:id', getQuizById);         // anyone can view/take a specific quiz

module.exports = router;