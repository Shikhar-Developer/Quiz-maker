import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const emptyQuestion = () => ({
    questionText: '',
    options: ['', ''],
    correctAnswer: '',
});

const CreateQuiz = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [questions, setQuestions] = useState([emptyQuestion()]);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleQuestionTextChange = (qIndex, value) => {
        const updated = [...questions];
        updated[qIndex].questionText = value;
        setQuestions(updated);
    };

    const handleOptionChange = (qIndex, oIndex, value) => {
        const updated = [...questions];
        updated[qIndex].options[oIndex] = value;
        setQuestions(updated);
    };

    const handleCorrectAnswerChange = (qIndex, value) => {
        const updated = [...questions];
        updated[qIndex].correctAnswer = value;
        setQuestions(updated);
    };

    const addOption = (qIndex) => {
        const updated = [...questions];
        updated[qIndex].options.push('');
        setQuestions(updated);
    };

    const removeOption = (qIndex, oIndex) => {
        const updated = [...questions];
        updated[qIndex].options.splice(oIndex, 1);
        setQuestions(updated);
    };

    const addQuestion = () => {
        setQuestions([...questions, emptyQuestion()]);
    };

    const removeQuestion = (qIndex) => {
        setQuestions(questions.filter((_, index) => index !== qIndex));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!title.trim()) {
            return setError('Quiz title is required');
        }

        for (const q of questions) {
            if (!q.questionText.trim() || q.options.some((o) => !o.trim()) || !q.correctAnswer) {
                return setError('Please fill in all question fields, options, and select a correct answer');
            }
        }

        try {
            await api.post('/quizzes', { title, description, questions });
            setSuccess('Quiz created successfully!');
            setTimeout(() => navigate('/quizzes'), 1000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create quiz');
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-5">Create a New Quiz</h2>

            {error && (
                <p className="bg-red-100 text-red-700 px-3 py-2 rounded mb-3 text-sm">{error}</p>
            )}
            {success && (
                <p className="bg-green-100 text-green-700 px-3 py-2 rounded mb-3 text-sm">{success}</p>
            )}

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Quiz Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 w-full mb-4"
                />
                <textarea
                    placeholder="Quiz Description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 w-full mb-5 min-h-[70px] resize-y"
                />

                {questions.map((q, qIndex) => (
                    <div key={qIndex} className="border border-gray-200 rounded-md p-4 mb-5 bg-gray-50">
                        <div className="flex flex-wrap justify-between items-center mb-3 gap-2">
                            <h4 className="font-semibold">Question {qIndex + 1}</h4>
                            {questions.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeQuestion(qIndex)}
                                    className="bg-danger hover:bg-dangerDark text-white text-sm px-3 py-1 rounded"
                                >
                                    Remove Question
                                </button>
                            )}
                        </div>

                        <input
                            type="text"
                            placeholder="Enter question text"
                            value={q.questionText}
                            onChange={(e) => handleQuestionTextChange(qIndex, e.target.value)}
                            className="border border-gray-300 rounded px-3 py-2 w-full mb-3"
                        />

                        {q.options.map((option, oIndex) => (
                            <div key={oIndex} className="flex items-center gap-2 mb-2">
                                <input
                                    type="radio"
                                    name={`correct-${qIndex}`}
                                    checked={q.correctAnswer === option && option !== ''}
                                    onChange={() => handleCorrectAnswerChange(qIndex, option)}
                                    title="Mark as correct answer"
                                />
                                <input
                                    type="text"
                                    placeholder={`Option ${oIndex + 1}`}
                                    value={option}
                                    onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                                    className="border border-gray-300 rounded px-3 py-2 flex-1"
                                />
                                {q.options.length > 2 && (
                                    <button
                                        type="button"
                                        onClick={() => removeOption(qIndex, oIndex)}
                                        className="bg-danger hover:bg-dangerDark text-white text-sm px-2 py-1 rounded"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        ))}

                        <button
                            type="button"
                            onClick={() => addOption(qIndex)}
                            className="bg-success hover:bg-successDark text-white text-sm px-3 py-1.5 rounded mt-1"
                        >
                            + Add Option
                        </button>
                    </div>
                ))}

                <button
                    type="button"
                    onClick={addQuestion}
                    className="bg-success hover:bg-successDark text-white px-4 py-2 rounded mb-4 block"
                >
                    + Add Another Question
                </button>

                <button
                    type="submit"
                    className="bg-primary hover:bg-primaryDark text-white font-bold w-full py-3 rounded"
                >
                    Create Quiz
                </button>
            </form>
        </div>
    );
};

export default CreateQuiz;