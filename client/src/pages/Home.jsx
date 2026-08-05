import { Link } from 'react-router-dom';

// This is the "Home Page" requirement: welcome message + option to create or take a quiz
const Home = () => {
    return (
        <div className="text-center py-16 px-4">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
                Welcome to Quiz Maker
            </h1>
            <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-xl mx-auto">
                Create your own quizzes or test your knowledge with quizzes made by others.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                    to="/create-quiz"
                    className="bg-primary hover:bg-primaryDark text-white font-bold px-7 py-3 rounded-md"
                >
                    Create a Quiz
                </Link>
                <Link
                    to="/quizzes"
                    className="bg-gray-500 hover:bg-gray-600 text-white font-bold px-7 py-3 rounded-md"
                >
                    Take a Quiz
                </Link>
            </div>
        </div>
    );
};

export default Home;