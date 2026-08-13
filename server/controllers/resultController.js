const Quiz = require('../models/Quiz');
const Result = require('../models/Result');

// @route  POST /api/results/:quizId
// @desc   Submit answers for a quiz, calculate score, save result
const submitQuiz = async (req, res) => {
    try {
        const { answers } = req.body;
        // expected format: answers = [{ questionText, selectedAnswer }, ...]

        const quiz = await Quiz.findById(req.params.quizId);
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        if (!answers || answers.length === 0) {
            return res.status(400).json({ message: 'No answers submitted' });
        }

        let score = 0;
        const detailedAnswers = [];

        // Go through each question in the quiz and compare it to what the user submitted
        quiz.questions.forEach((question) => {
            const userAnswer = answers.find(
                (a) => a.questionText === question.questionText
            );

            const selectedAnswer = userAnswer ? userAnswer.selectedAnswer : null;
            const isCorrect = selectedAnswer === question.correctAnswer;

            if (isCorrect) score++;

            detailedAnswers.push({
                questionText: question.questionText,
                selectedAnswer,
                correctAnswer: question.correctAnswer,
                isCorrect,
            });
        });

        // Save the result to the database
        // req.user is optional here - if logged in, we track it; if not, we still allow taking the quiz
        const result = await Result.create({
            quiz: quiz._id,
            user: req.user ? req.user._id : null,
            score,
            totalQuestions: quiz.questions.length,
            answers: detailedAnswers,
        });

        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @route  GET /api/results/:id
// @desc   Get a specific result (to display on the Quiz Results page)
const getResultById = async (req, res) => {
    try {
        const result = await Result.findById(req.params.id).populate('quiz', 'title');

        if (!result) {
            return res.status(404).json({ message: 'Result not found' });
        }

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { submitQuiz, getResultById };