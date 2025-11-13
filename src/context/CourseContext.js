import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import { useAuth } from "./AuthContext";

const CourseContext = createContext();

// ------------------------------
// ✅ INITIAL SAMPLE COURSES
// ------------------------------
const initialCourses = [
  {
    id: "CN101",
    title: "Computer Networks",
    description: "Learn TCP/IP, Routing, DNS, HTTP, OSI model and networking basics.",
    teacherId: "teacher1",
    instructor: "Prof. Amit Desai",
    students: ["student1"],
    published: true
  },
  {
    id: "SDAM101",
    title: "Software Design & Modeling",
    description: "Covers UML diagrams, software modeling techniques and SDLC.",
    teacherId: "teacher1",
    instructor: "Dr. Sarah Johnson",
    students: ["student1"],
    published: true
  },
  {
    id: "AI101",
    title: "Introduction to AI",
    description: "Basics of AI, search algorithms, machine learning foundations.",
    teacherId: "teacher2",
    instructor: "Dr. Neha Sharma",
    students: ["student1"],
    published: true
  },
  {
    id: "WD101",
    title: "Web Development Fundamentals",
    description: "HTML, CSS, JavaScript, responsive UI and web project building.",
    teacherId: "teacher3",
    instructor: "Prof. Amit Desai",
    students: ["student1"],
    published: true
  }
];

// ------------------------------
// ✅ INITIAL QUIZ DATA
// ------------------------------
const initialQuizzes = [
  {
    id: "QZ001",
    title: "Basics of Computer Networks",
    courseId: "CN101",
    questions: [
      {
        question: "What does TCP stand for?",
        options: ["Transmission Control Protocol", "Transfer Control Process", "Time Control Protocol", "None"],
        answer: "Transmission Control Protocol"
      }
    ]
  }
];


export const CourseProvider = ({ children }) => {
  const { currentUser } = useAuth();

  // ------------------------------
  // ⭐ PERSISTENT COURSES
  // ------------------------------
  const [courses, setCourses] = useState(() => {
    const stored = localStorage.getItem("eduverse_courses");
    return stored ? JSON.parse(stored) : initialCourses;
  });

  useEffect(() => {
    localStorage.setItem("eduverse_courses", JSON.stringify(courses));
  }, [courses]);

  // ------------------------------
  // ⭐ PERSISTENT QUIZZES
  // ------------------------------
  const [quizzes, setQuizzes] = useState(() => {
    const stored = localStorage.getItem("eduverse_quizzes");
    return stored ? JSON.parse(stored) : initialQuizzes;
  });

  useEffect(() => {
    localStorage.setItem("eduverse_quizzes", JSON.stringify(quizzes));
  }, [quizzes]);

  // ------------------------------
  // ⭐ COURSE LOGIC
  // ------------------------------
  const generateCourseId = (title = "") =>
    `${title.replace(/\s+/g, "").toUpperCase().slice(0, 4)}${Math.floor(Math.random() * 9000) + 1000}`;

  const createCourse = ({ title, description, published = true }) => {
    if (!currentUser || currentUser.role !== "teacher")
      return { ok: false, message: "Only teachers can create courses" };

    const newCourse = {
      id: generateCourseId(title),
      title,
      description,
      teacherId: currentUser.id,
      instructor: currentUser.name,
      students: [],
      published
    };

    setCourses(prev => [newCourse, ...prev]);
    return { ok: true, course: newCourse };
  };

  const joinCourse = (courseId) => {
    if (!currentUser || currentUser.role !== "student")
      return { ok: false, message: "Only students can join courses" };

    setCourses(prev =>
      prev.map(c =>
        c.id === courseId && !c.students.includes(currentUser.id)
          ? { ...c, students: [...c.students, currentUser.id] }
          : c
      )
    );
    return { ok: true };
  };

  const leaveCourse = (courseId) => {
    if (!currentUser) return { ok: false };

    setCourses(prev =>
      prev.map(c =>
        c.id === courseId
          ? { ...c, students: c.students.filter(s => s !== currentUser.id) }
          : c
      )
    );
    return { ok: true };
  };

  // ------------------------------
  // ⭐ DERIVED LISTS
  // ------------------------------
  const publishedCourses = useMemo(() => courses.filter(c => c.published), [courses]);

  const myTeachingCourses = useMemo(
    () => (currentUser?.role === "teacher" ? courses.filter(c => c.teacherId === currentUser.id) : []),
    [courses, currentUser]
  );

  const myEnrolledCourses = useMemo(
    () => (currentUser?.role === "student" ? courses.filter(c => c.students.includes(currentUser.id)) : []),
    [courses, currentUser]
  );

  // ------------------------------
  // ⭐ QUIZ LOGIC
  // ------------------------------
  const addQuiz = (quiz) => {
    const newQuiz = {
      ...quiz,
      id: `QZ${Math.floor(Math.random() * 90000)}`,
      teacherId: currentUser?.id || "unknown"
    };
    setQuizzes(prev => [newQuiz, ...prev]);
    return { ok: true, quiz: newQuiz };
  };

  const getQuizzes = () => quizzes;

  const getQuizzesByCourse = (courseId) => quizzes.filter(q => q.courseId === courseId);

  return (
    <CourseContext.Provider
      value={{
        courses,
        publishedCourses,
        myTeachingCourses,
        myEnrolledCourses,
        createCourse,
        joinCourse,
        leaveCourse,

        quizzes,
        addQuiz,
        getQuizzes,
        getQuizzesByCourse
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = () => useContext(CourseContext);
