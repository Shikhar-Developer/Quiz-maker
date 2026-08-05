import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';

import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import CreateQuiz from './pages/CreateQuiz';
import QuizListing from './pages/QuizListing';
import TakeQuiz from './pages/TakeQuiz';
import QuizResults from './pages/QuizResults';


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/quizzes" element={<QuizListing />} />
            <Route path="/quizzes/:id" element={<TakeQuiz />} />
            <Route path="/results/:id" element={<QuizResults />} />

            {/* Protected route: only logged-in users can create a quiz */}
            <Route
              path="/create-quiz"
              element={
                <PrivateRoute>
                  <CreateQuiz />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;