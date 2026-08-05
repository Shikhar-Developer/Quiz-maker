const mongoose = require('mongoose');

// Each question has text, an array of options, and the correct answer
const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        required: true,
    },
    options: {
        type: [String], // array of strings, e.g. ["Paris", "London", "Rome", "Berlin"]
        required: true,
    },
    correctAnswer: {
        type: String, // must exactly match one of the strings in "options"
        required: true,
    },
});

const quizSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        questions: {
            type: [questionSchema], // array of questions defined above
            required: true,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId, // links to the User who made this quiz
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Quiz', quizSchema);