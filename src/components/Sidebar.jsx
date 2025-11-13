// src/components/Sidebar.js
import React, { useState } from "react";
import {
  Home,
  BookOpen,
  Target,
  Medal,
  MessageSquare,
  BarChart3,
  LogOut,
  HelpCircle,
  FileDown,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import ChatSupport from "./ChatSupport";

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const { currentUser } = useAuth();
  const [showChat, setShowChat] = useState(false);

  // -------------------------------------
  // ⭐ STUDENT NAVIGATION
  // -------------------------------------
  const studentNav = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "courses", label: "Courses", icon: BookOpen },
    { id: "quiz", label: "Quiz", icon: Target },
    { id: "leaderboard", label: "Leaderboard", icon: Medal },
    { id: "forum", label: "Forum", icon: MessageSquare },
    { id: "feedback", label: "Feedback", icon: MessageSquare },
    { id: "pathway", label: "Learning Pathway", icon: Sparkles }, // ⭐ NEW TAB FOR STUDENTS
  ];

  // -------------------------------------
  // ⭐ TEACHER NAVIGATION
  // -------------------------------------
  const teacherNav = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "courses", label: "Courses", icon: BookOpen },
    { id: "quiz", label: "Quiz", icon: Target },
    { id: "leaderboard", label: "Leaderboard", icon: Medal },
    { id: "forum", label: "Forum", icon: MessageSquare },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "reports", label: "Reports", icon: FileDown }, // ⭐ NEW TEACHER REPORT TAB
  ];

  const navItems = currentUser?.role === "teacher" ? teacherNav : studentNav;

  return (
    <div className="w-64 bg-gradient-to-b from-purple-700 to-blue-700 text-white p-6 flex flex-col min-h-screen relative">

      {/* ---------- LOGO ---------- */}
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-white p-2 rounded-xl shadow-sm">
          <BookOpen className="w-7 h-7 text-purple-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">EduVerse</h1>
          <p className="text-xs opacity-75">
            {currentUser?.role === "teacher" ? "Teacher Portal" : "Student Portal"}
          </p>
        </div>
      </div>

      {/* ---------- NAVIGATION ---------- */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${active ? "bg-white text-purple-700" : "text-white hover:bg-white/10"}
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="font-semibold">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ---------- BOTTOM BUTTONS ---------- */}
      <div className="mt-4 space-y-2">

        {/* Reload + Chat */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.location.reload()}
            className="flex-1 bg-white text-purple-700 py-2 rounded-xl font-semibold hover:shadow transition"
          >
            Reload
          </button>

          <button
            onClick={() => setShowChat(!showChat)}
            className="p-2 bg-white/10 rounded-xl hover:bg-white/20 transition"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>

        {/* Logout */}
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-3 px-4 py-3 text-white hover:bg-white/10 rounded-xl transition"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-semibold">Logout</span>
        </button>
      </div>

      {/* ---------- CHAT SUPPORT ---------- */}
      <ChatSupport isOpen={showChat} onClose={() => setShowChat(false)} />
    </div>
  );
};

export default Sidebar;
