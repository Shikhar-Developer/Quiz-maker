import { Link } from 'react-router-dom';

const QuizCard = ({ quiz }) => {
    return (
        <div className="bg-white rounded-lg shadow p-4 flex flex-col justify-between">
            <div>
                <h3 className="font-bold text-lg mb-2">{quiz.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{quiz.description}</p>
                <div className="flex justify-between text-xs text-gray-500 mb-3">
                    <span>{quiz.questionCount} questions</span>
                    <span>By {quiz.createdBy?.name || 'Unknown'}</span>
                </div>
            </div>
            <Link
                to={`/quizzes/${quiz._id}`}
                className="bg-primary hover:bg-primaryDark text-white text-center font-semibold py-2 rounded"
            >
                Take Quiz
            </Link>
        </div>
    );
};

export default QuizCard;