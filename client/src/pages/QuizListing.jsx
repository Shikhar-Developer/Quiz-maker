import { useState, useEffect } from 'react';
import api from '../api/axios';
import QuizCard from '../components/QuizCard';

const QuizListing = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                const res = await api.get('/quizzes');
                setQuizzes(res.data);
            } catch (err) {
                setError('Failed to load quizzes');
            } finally {
                setLoading(false);
            }
        };

        fetchQuizzes();
    }, []);

    if (loading) return <p className="text-center text-gray-500 py-10">Loading quizzes...</p>;
    if (error) return <p className="bg-red-100 text-red-700 px-3 py-2 rounded text-sm">{error}</p>;

    return (
        <div className="mt-2 ml-2">
            <h2 className="text-2xl font-bold mb-5">Available Quizzes</h2>

            {quizzes.length === 0 ? (
                <p className="text-center text-gray-500 py-10">
                    No quizzes available yet. Be the first to create one!
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                    {quizzes.map((quiz) => (
                        <QuizCard key={quiz._id} quiz={quiz} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default QuizListing;