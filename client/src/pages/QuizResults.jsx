import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

const QuizResults = () => {
    const { id } = useParams();

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchResult = async () => {
            try {
                const res = await api.get(`/results/${id}`);
                setResult(res.data);
            } catch (err) {
                setError('Result not found');
            } finally {
                setLoading(false);
            }
        };

        fetchResult();
    }, [id]);

    if (loading) return <p className="text-center text-gray-500 py-10">Loading results...</p>;
    if (error) return <p className="bg-red-100 text-red-700 px-3 py-2 rounded text-sm">{error}</p>;
    if (!result) return null;

    const percentage = Math.round((result.score / result.totalQuestions) * 100);

    return (
        <div className="bg-white p-6 rounded-lg shadow max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-5">
                Quiz Results: {result.quiz?.title}
            </h2>

            <div className="text-center my-6">
                <p className="text-4xl font-bold text-primary">
                    {result.score} / {result.totalQuestions}
                </p>
                <p className="text-lg text-gray-600 mt-1">{percentage}%</p>
            </div>

            <div>
                <h3 className="font-semibold mb-3">Answer Breakdown</h3>

                <div className="flex flex-col gap-3">
                    {result.answers.map((answer, index) => (
                        <div
                            key={index}
                            className={`px-4 py-3 rounded-md border-l-4 ${answer.isCorrect
                                    ? 'bg-green-50 border-success'
                                    : 'bg-red-50 border-danger'
                                }`}
                        >
                            <p className="font-semibold mb-1">
                                {index + 1}. {answer.questionText}
                            </p>
                            <p className="text-sm">
                                Your answer: <strong>{answer.selectedAnswer || 'No answer selected'}</strong>
                            </p>
                            {!answer.isCorrect && (
                                <p className="text-sm">
                                    Correct answer: <strong>{answer.correctAnswer}</strong>
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <Link
                to="/quizzes"
                className="bg-primary hover:bg-primaryDark text-white font-bold text-center block mt-6 py-2.5 rounded"
            >
                Take Another Quiz
            </Link>
        </div>
    );
};

export default QuizResults;