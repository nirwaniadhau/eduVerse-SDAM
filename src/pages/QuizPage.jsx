
import React, { useState } from "react";
import { useCourses } from "../context/CourseContext";
import { BookOpen, Star } from "lucide-react";

/**
 * Student Quiz Page
 * - Reads quizzes from CourseContext (teacher-created quizzes)
 * - Shows explanation when wrong
 * - Shows badge popup on submit
 */

const QuizPage = () => {
  const { quizzes } = useCourses();

  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showExplanation, setShowExplanation] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [showBadge, setShowBadge] = useState(false);

  // ✅ Handle answer selection
  const handleAnswer = () => {
    const currentQ = selectedQuiz.questions[currentQuestion];
    const correct = selectedAnswer === currentQ.answer;
    setIsCorrect(correct);
    setShowExplanation(true);
    if (correct) setScore((prev) => prev + 1);
  };

  // ✅ Handle next question
  const handleNext = () => {
    setShowExplanation(false);
    setSelectedAnswer("");
    if (currentQuestion + 1 < selectedQuiz.questions.length) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      // ✅ Quiz finished
      setShowBadge(true);
    }
  };

  // ✅ Reset quiz
  const handleCloseBadge = () => {
    setSelectedQuiz(null);
    setCurrentQuestion(0);
    setShowBadge(false);
    setScore(0);
  };

  return (
    <div className="p-6 animate-fadeIn min-h-screen relative">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
        <BookOpen className="w-7 h-7 mr-3 text-purple-600" />
        Quizzes
      </h1>

      {/* ✅ Quiz List */}
      {!selectedQuiz && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {quizzes.length === 0 ? (
            <p className="text-gray-500 text-sm">No quizzes available yet.</p>
          ) : (
            quizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-3xl p-6 shadow-xl transition-all hover:scale-[1.03]"
              >
                <h2 className="text-lg font-bold mb-2">{quiz.title}</h2>
                <p className="text-sm opacity-90 mb-4">
                  {quiz.questions.length} Questions
                </p>
                <button
                  onClick={() => setSelectedQuiz(quiz)}
                  className="w-full bg-white text-purple-700 py-2 rounded-xl font-semibold hover:bg-purple-50 transition"
                >
                  Start Quiz
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* ✅ Quiz Modal */}
      {selectedQuiz && !showBadge && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-8 rounded-3xl shadow-2xl w-[30rem] animate-fadeIn">
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              {selectedQuiz.title}
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Question {currentQuestion + 1} of {selectedQuiz.questions.length}
            </p>

            <div>
              <p className="text-gray-800 font-medium mb-4">
                {selectedQuiz.questions[currentQuestion].question}
              </p>
              <div className="space-y-3">
                {selectedQuiz.questions[currentQuestion].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedAnswer(option)}
                    className={`w-full text-left px-4 py-2 border-2 rounded-xl transition-all ${
                      selectedAnswer === option
                        ? "border-purple-600 bg-purple-50"
                        : "border-gray-200 hover:border-purple-400"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* ✅ Explanation Section */}
            {showExplanation && (
              <div className="mt-4">
                <p
                  className={`text-sm p-3 rounded-xl ${
                    isCorrect
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {isCorrect
                    ? "✅ Correct! Great job!"
                    : `❌ Incorrect! ${
                        selectedQuiz.questions[currentQuestion].explanation
                      }`}
                </p>
              </div>
            )}

            <div className="flex justify-end mt-6">
              {!showExplanation ? (
                <button
                  onClick={handleAnswer}
                  disabled={!selectedAnswer}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-2 rounded-xl font-semibold hover:scale-[1.03] transition disabled:opacity-50"
                >
                  Submit
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-2 rounded-xl font-semibold hover:scale-[1.03] transition"
                >
                  {currentQuestion + 1 < selectedQuiz.questions.length
                    ? "Next"
                    : "Finish"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ✅ Badge Popup */}
      {showBadge && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50 animate-fadeIn">
          <div className="bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-3xl p-8 text-center shadow-2xl w-[28rem]">
            <Star className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
            <h2 className="text-2xl font-bold mb-2">🎉 Quiz Completed!</h2>
            <p className="text-lg mb-4">
              You scored{" "}
              <span className="font-semibold text-yellow-300">
                {score}/{selectedQuiz.questions.length}
              </span>{" "}
              correct answers!
            </p>
            <p className="text-sm opacity-90 mb-4">
              You earned the{" "}
              <span className="font-semibold">Learning Champion</span> badge 🏅
            </p>
            <button
              onClick={handleCloseBadge}
              className="bg-white text-purple-700 px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizPage;
