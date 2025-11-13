import React, { useState } from "react";
import { useFeedback } from "../context/FeedbackContext";
import { useAuth } from "../context/AuthContext";
import { ArrowLeft, CheckCircle } from "lucide-react";

const FeedbackForm = ({ course, onBack }) => {
  const { submitFeedback } = useFeedback();
  const { currentUser } = useAuth();

  const [form, setForm] = useState({
    understanding: "",
    clarity: "",
    materials: "",
    difficulty: "",
    suggestion: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = () => {
    if (!form.understanding || !form.clarity || !form.materials || !form.difficulty) {
      alert("Please fill all required fields.");
      return;
    }

    submitFeedback({
      courseId: course.id,
      courseName: course.title,
      student: currentUser?.name || "Student",
      ...form,
      submittedAt: new Date().toLocaleString(),
    });

    setSubmitted(true);
    setTimeout(() => onBack(), 1200);
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl max-w-3xl mx-auto animate-slideUp">
      {/* Back Button */}
      <button onClick={onBack} className="flex items-center gap-2 text-purple-700 mb-4">
        <ArrowLeft /> Back to Courses
      </button>

      {/* Title */}
      <h2 className="text-2xl font-bold mb-2">{course.title}</h2>
      <p className="text-gray-600 mb-6">Provide feedback for this course</p>

      {/* Understanding */}
      <div className="mb-6">
        <label className="font-semibold">How well did you understand the course?</label>
        <div className="flex gap-4 mt-2">
          {["Poor", "Fair", "Good", "Excellent"].map((opt) => (
            <label key={opt} className="flex items-center gap-2">
              <input
                type="radio"
                name="understanding"
                value={opt}
                checked={form.understanding === opt}
                onChange={() => handleChange("understanding", opt)}
              />{" "}
              {opt}
            </label>
          ))}
        </div>
      </div>

      {/* Clarity */}
      <div className="mb-6">
        <label className="font-semibold">How clear was the teaching?</label>
        <div className="flex gap-4 mt-2">
          {["Poor", "Fair", "Good", "Excellent"].map((opt) => (
            <label key={opt} className="flex items-center gap-2">
              <input
                type="radio"
                name="clarity"
                value={opt}
                checked={form.clarity === opt}
                onChange={() => handleChange("clarity", opt)}
              />{" "}
              {opt}
            </label>
          ))}
        </div>
      </div>

      {/* Materials helpful */}
      <div className="mb-6">
        <label className="font-semibold">Were the study materials helpful?</label>
        <div className="flex gap-4 mt-2">
          {["Yes", "No"].map((opt) => (
            <label key={opt} className="flex items-center gap-2">
              <input
                type="radio"
                name="materials"
                value={opt}
                checked={form.materials === opt}
                onChange={() => handleChange("materials", opt)}
              />{" "}
              {opt}
            </label>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div className="mb-6">
        <label className="font-semibold">Course difficulty</label>
        <div className="flex gap-4 mt-2">
          {["Easy", "Medium", "Hard"].map((opt) => (
            <label key={opt} className="flex items-center gap-2">
              <input
                type="radio"
                name="difficulty"
                value={opt}
                checked={form.difficulty === opt}
                onChange={() => handleChange("difficulty", opt)}
              />{" "}
              {opt}
            </label>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      <div className="mb-6">
        <label className="font-semibold">Suggestions (optional)</label>
        <textarea
          value={form.suggestion}
          onChange={(e) => handleChange("suggestion", e.target.value)}
          className="w-full border-2 rounded-xl p-3 mt-2"
          rows="3"
        ></textarea>
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-bold"
      >
        Submit Feedback
      </button>

      {submitted && (
        <div className="flex items-center gap-2 mt-4 text-green-600">
          <CheckCircle className="w-6 h-6" />
          Feedback submitted!
        </div>
      )}
    </div>
  );
};

export default FeedbackForm;
