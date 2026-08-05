const Quiz = require('../models/Quiz');

// @route  POST /api/quizzes
// @desc   Create a new quiz (protected route - must be logged in)
const createQuiz = async (req, res) => {
    try {
        const { title, description, questions } = req.body;

        if (!title || !questions || questions.length === 0) {
            return res.status(400).json({ message: 'Title and at least one question are required' });
        }

        // Basic validation: each question needs text, options, and a correct answer
        for (const q of questions) {
            if (!q.questionText || !q.options || q.options.length < 2 || !q.correctAnswer) {
                return res.status(400).json({
                    message: 'Each question needs text, at least 2 options, and a correct answer',
                });
            }
            if (!q.options.includes(q.correctAnswer)) {
                return res.status(400).json({
                    message: 'Correct answer must match one of the given options',
                });
            }
        }

        const quiz = await Quiz.create({
            title,
            description,
            questions,
            createdBy: req.user._id, // comes from the "protect" middleware
        });

        res.status(201).json(quiz);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @route  GET /api/quizzes
// @desc   Get list of all quizzes (for the Quiz Listing page)
const getQuizzes = async (req, res) => {
    try {
        // We only send title, description, createdBy, and question COUNT here —
        // not the actual questions/answers, since users browsing shouldn't see answers early.
        const quizzes = await Quiz.find()
            .select('title description createdBy questions createdAt')
            .populate('createdBy', 'name');

        // Reshape response to include a questionCount instead of full questions array
        const formatted = quizzes.map((quiz) => ({
            _id: quiz._id,
            title: quiz.title,
            description: quiz.description,
            createdBy: quiz.createdBy,
            questionCount: quiz.questions.length,
            createdAt: quiz.createdAt,
        }));

        res.json(formatted);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @route  GET /api/quizzes/:id
// @desc   Get a single quiz (with full questions) so a user can take it
const getQuizById = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);

        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        res.json(quiz);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createQuiz, getQuizzes, getQuizById };