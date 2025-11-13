// src/pages/Dashboard/StudentDashboard.js
import React from "react";
import {
  ArrowRight,
  BookOpen,
  Flame,
  Medal,
  Trophy,
  Smile,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { useCourses } from "../../context/CourseContext";
import FloatingParticles from "../../components/FloatingParticles";

const StudentDashboard = ({ onNavigate }) => {
  const { currentUser } = useAuth();
  const { publishedCourses } = useCourses();

  // Demo stats (you can replace with real)
  const stats = {
    points: 2387,
    coursesCompleted: 7,
    rank: 4,
    badges: 3,
    streak: 31,
  };

  return (
    <div className="p-6 space-y-6 animate-fadeIn relative min-h-screen">
      <FloatingParticles />

      {/* ==================== TOP SECTION ==================== */}
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome back, {currentUser?.name || "Student"}! 👋
          </h1>
          <p className="text-gray-600">
            Ready to continue your learning journey?
          </p>

          {/* Did You Know + Motivation Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-5 rounded-2xl text-white shadow-lg">
              <p className="text-lg font-semibold">💡 Did You Know?</p>
              <p className="text-sm opacity-90 mt-1">
                The first computer programmer was Ada Lovelace in 1843!
              </p>
            </div>

            <div className="bg-gradient-to-r from-pink-400 to-purple-500 p-5 rounded-2xl text-white shadow-lg">
              <p className="italic text-sm opacity-90">
                "The expert in anything was once a beginner."
              </p>
              <p className="text-xs text-right mt-1">— Helen Hayes</p>
            </div>
          </div>
        </div>

        {/* Streak Card */}
        <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-6 py-4 rounded-2xl shadow-lg">
          <Flame className="w-7 h-7 mb-1" />
          <p className="text-xs opacity-80">Current Streak</p>
          <p className="text-3xl font-bold">{stats.streak} Days</p>
        </div>
      </div>

      {/* ==================== STAT CARDS ==================== */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10">
        {/* Total Points */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 p-6 rounded-2xl text-white shadow-lg hover:scale-105 transition">
          <Trophy className="w-7 h-7" />
          <p className="text-sm opacity-80 mt-2">Total Points</p>
          <p className="text-3xl font-bold">{stats.points}</p>
        </div>

        {/* Courses Completed */}
        <div
          onClick={() => onNavigate("courses")}
          className="bg-gradient-to-br from-blue-500 to-blue-700 p-6 rounded-2xl text-white shadow-lg hover:scale-105 transition cursor-pointer"
        >
          <BookOpen className="w-7 h-7" />
          <p className="text-sm opacity-80 mt-2">Courses Completed</p>
          <p className="text-3xl font-bold">{stats.coursesCompleted}</p>
        </div>

        {/* Global Rank */}
        <div
          onClick={() => onNavigate("leaderboard")}
          className="bg-gradient-to-br from-green-500 to-green-700 p-6 rounded-2xl text-white shadow-lg hover:scale-105 transition cursor-pointer"
        >
          <Medal className="w-7 h-7" />
          <p className="text-sm opacity-80 mt-2">Global Rank</p>
          <p className="text-3xl font-bold">#{stats.rank}</p>
        </div>

        {/* Badges Earned */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-700 p-6 rounded-2xl text-white shadow-lg hover:scale-105 transition">
          <Medal className="w-7 h-7" />
          <p className="text-sm opacity-80 mt-2">Badges Earned</p>
          <p className="text-3xl font-bold">{stats.badges}/6</p>
        </div>
      </div>

      {/* ==================== CONTINUE LEARNING ==================== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Continue Learning
          </h2>

          {publishedCourses.length === 0 ? (
            <p className="text-gray-500 text-sm">
              No ongoing courses. Start one now!
            </p>
          ) : (
            publishedCourses.map((course) => (
              <div
                key={course.id}
                className="border-2 border-gray-100 rounded-xl p-4 mb-4 hover:border-purple-300 transition cursor-pointer"
              >
                <div className="flex justify-between mb-2">
                  <div>
                    <h3 className="font-bold">{course.title}</h3>
                    <p className="text-xs text-gray-500">
                      {course.instructor || "Instructor"}
                    </p>
                  </div>

                  <span className="px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-700">
                    {course.progress || 0}%
                  </span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                  <div
                    className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full"
                    style={{ width: `${course.progress || 0}%` }}
                  />
                </div>

                <button
                  onClick={() => onNavigate("courses")}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* ==================== BADGES + MOTIVATION ==================== */}
        <div className="space-y-4">
          {/* Recent Badges */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Recent Badges
            </h2>

            <div className="space-y-3">
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <p className="font-bold">🎯 First Steps</p>
                <p className="text-xs text-gray-600">
                  Complete your first course
                </p>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <p className="font-bold">🧠 Quiz Master</p>
                <p className="text-xs text-gray-600">Score 90+ on 5 quizzes</p>
              </div>
            </div>
          </div>

          {/* Encouragement card */}
          <div className="bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl p-6 text-white shadow-lg">
            <Smile className="w-8 h-8 mb-3" />
            <h3 className="font-bold text-lg mb-2">Keep Going!</h3>
            <p className="text-sm">
              You're doing amazing! Just 3 more lessons to complete this week's
              goal! 🎉
            </p>
          </div>
        </div>
      </div>

      {/* ==================== LEADERBOARD ==================== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
        <div className="bg-white rounded-3xl p-6 shadow-lg">
          <h3 className="font-bold mb-3">Leaderboard</h3>
          <ol className="space-y-2 text-sm">
            {publishedCourses.slice(0, 5).map((c, i) => (
              <li key={c.id} className="flex justify-between">
                <div>
                  <p className="font-medium">
                    {i + 1}. {c.title}
                  </p>
                </div>
                <div className="text-indigo-600 text-sm">
                  {c.students?.length || 0} learners
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
