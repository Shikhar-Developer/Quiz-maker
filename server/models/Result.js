const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema(
    {
        quiz: {
            type: mongoose.Schema.Types.ObjectId, // which quiz was taken
            ref: 'Quiz',
            required: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId, // who took it
            ref: 'User',
            required: true,
        },
        score: {
            type: Number, // number of correct answers
            required: true,
        },
        totalQuestions: {
            type: Number,
            required: true,
        },
        answers: [
            {
                questionText: String,
                selectedAnswer: String,
                correctAnswer: String,
                isCorrect: Boolean,
            },
        ],
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Result', resultSchema);