import React, { useState } from "react";
import { useCourses } from "../context/CourseContext";
import FeedbackForm from "./FeedbackForm";

const FeedbackPage = () => {
  const { myEnrolledCourses } = useCourses();
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="p-6 animate-fadeIn">
      <h1 className="text-3xl font-bold mb-6">Feedback</h1>

      {/* If course not selected → Show course list */}
      {!selectedCourse && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {myEnrolledCourses.map((course) => (
            <div
              key={course.id}
              className="bg-gradient-to-br from-purple-600 to-blue-600 text-white p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition cursor-pointer"
            >
              <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
              <p className="opacity-80 mb-4">{course.instructor}</p>
              <button
                onClick={() => setSelectedCourse(course)}
                className="bg-white text-purple-700 w-full py-2 rounded-xl font-semibold hover:bg-purple-100 transition"
              >
                Give Feedback
              </button>
            </div>
          ))}
        </div>
      )}

      {/* If course selected → Show feedback form */}
      {selectedCourse && (
        <FeedbackForm
          course={selectedCourse}
          onBack={() => setSelectedCourse(null)}
        />
      )}
    </div>
  );
};

export default FeedbackPage;
