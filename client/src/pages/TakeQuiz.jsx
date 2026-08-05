import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import QuestionBlock from '../components/QuestionBlock';

const TakeQuiz = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [quiz, setQuiz] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                const res = await api.get(`/quizzes/${id}`);
                setQuiz(res.data);
            } catch (err) {
                setError('Quiz not found');
            } finally {
                setLoading(false);
            }
        };

        fetchQuiz();
    }, [id]);

    const handleSelect = (option) => {
        const questionText = quiz.questions[currentIndex].questionText;
        const updated = [...answers];

        const existingIndex = updated.findIndex((a) => a.questionText === questionText);
        if (existingIndex !== -1) {
            updated[existingIndex].selectedAnswer = option;
        } else {
            updated.push({ questionText, selectedAnswer: option });
        }

        setAnswers(updated);
    };

    const getSelectedAnswer = () => {
        const questionText = quiz.questions[currentIndex].questionText;
        const found = answers.find((a) => a.questionText === questionText);
        return found ? found.selectedAnswer : null;
    };

    const handleNext = () => {
        if (currentIndex < quiz.questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        setError('');

        try {
            const res = await api.post(`/results/${id}`, { answers });
            navigate(`/results/${res.data._id}`);
        } catch (err) {
            setError('Failed to submit quiz');
            setSubmitting(false);
        }
    };

    if (loading) return <p className="text-center text-gray-500 py-10">Loading quiz...</p>;
    if (error) return <p className="bg-red-100 text-red-700 px-3 py-2 rounded text-sm">{error}</p>;
    if (!quiz) return null;

    const isLastQuestion = currentIndex === quiz.questions.length - 1;
    const currentQuestion = quiz.questions[currentIndex];

    return (
        <div className="bg-white p-6 rounded-lg shadow max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-5">{quiz.title}</h2>

            <QuestionBlock
                question={currentQuestion}
                selectedAnswer={getSelectedAnswer()}
                onSelect={handleSelect}
                questionNumber={currentIndex + 1}
                total={quiz.questions.length}
            />

            <div className="flex flex-col sm:flex-row justify-between gap-3 mt-6">
                <button
                    onClick={handlePrevious}
                    disabled={currentIndex === 0}
                    className="bg-primary hover:bg-primaryDark disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold px-5 py-2.5 rounded"
                >
                    Previous
                </button>

                {isLastQuestion ? (
                    <button
                        onClick={handleSubmit}
                        disabled={submitting}
                        className="bg-primary hover:bg-primaryDark disabled:bg-gray-300 text-white font-bold px-5 py-2.5 rounded"
                    >
                        {submitting ? 'Submitting...' : 'Submit Quiz'}
                    </button>
                ) : (
                    <button
                        onClick={handleNext}
                        className="bg-primary hover:bg-primaryDark text-white font-semibold px-5 py-2.5 rounded"
                    >
                        Next
                    </button>
                )}
            </div>
        </div>
    );
};

export default TakeQuiz;