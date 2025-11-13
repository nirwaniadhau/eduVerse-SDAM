import React from "react";
import { FileDown } from "lucide-react";
import jsPDF from "jspdf";

const mockStudents = [
  {
    id: 1,
    name: "Anushka Patil",
    roll: "CS2024-001",
    attendance: "92%",
    avgScore: "87%",
    progress: "78%",
    guardian: "Mr. Patil",
  },
  {
    id: 2,
    name: "Mayank Sharma",
    roll: "CS2024-002",
    attendance: "85%",
    avgScore: "74%",
    progress: "65%",
    guardian: "Mrs. Sharma",
  },
  {
    id: 3,
    name: "Nirwani Adhau",
    roll: "CS2024-003",
    attendance: "96%",
    avgScore: "91%",
    progress: "88%",
    guardian: "Mr. Adhau",
  },
];

const ReportPage = () => {
  const downloadReport = (student) => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Student Performance Report", 20, 20);

    doc.setFontSize(12);
    doc.text(`Name: ${student.name}`, 20, 40);
    doc.text(`Roll Number: ${student.roll}`, 20, 50);
    doc.text(`Guardian Name: ${student.guardian}`, 20, 60);

    doc.text("------------------------------------------------------", 20, 70);
    doc.text(`Attendance: ${student.attendance}`, 20, 85);
    doc.text(`Average Quiz Score: ${student.avgScore}`, 20, 95);
    doc.text(`Overall Course Progress: ${student.progress}`, 20, 105);
    doc.text("------------------------------------------------------", 20, 115);

    doc.text("Teacher Remarks:", 20, 130);
    doc.text(
      "The student is performing well academically. Shows improvement in quizzes and maintains good attendance.",
      20,
      140,
      { maxWidth: 170 }
    );

    doc.save(`${student.name}-Report.pdf`);
  };

  return (
    <div className="animate-fadeIn">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Student Performance Reports
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-purple-600 text-white">
              <th className="p-3 text-left">Student Name</th>
              <th className="p-3 text-left">Roll No.</th>
              <th className="p-3 text-left">Attendance</th>
              <th className="p-3 text-left">Avg Score</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {mockStudents.map((student) => (
              <tr key={student.id} className="border-b hover:bg-purple-50">
                <td className="p-3">{student.name}</td>
                <td className="p-3">{student.roll}</td>
                <td className="p-3">{student.attendance}</td>
                <td className="p-3">{student.avgScore}</td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => downloadReport(student)}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-xl font-semibold hover:shadow flex items-center gap-2 mx-auto"
                  >
                    <FileDown className="w-5 h-5" />
                    Download Report
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportPage;
