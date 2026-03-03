import React, { useState, useEffect } from "react";

interface Subject {
  id: number;
  name: string;
}

interface StudyProgress {
  id: number;
  subjectId: number;
  date: string;
  duration: number;
  content: string;
  note: string;
}

const StudyTracker: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [progress, setProgress] = useState<StudyProgress[]>([]);
  const [newSubject, setNewSubject] = useState<string>("");
  const [monthlyGoal, setMonthlyGoal] = useState<number>(0);
  const [totalStudyTime, setTotalStudyTime] = useState<number>(0);

  // Load data from localStorage
  useEffect(() => {
    const storedSubjects = JSON.parse(localStorage.getItem("subjects") || "[]");
    const storedProgress = JSON.parse(localStorage.getItem("progress") || "[]");
    const storedGoal = JSON.parse(localStorage.getItem("monthlyGoal") || "0");
    setSubjects(storedSubjects);
    setProgress(storedProgress);
    setMonthlyGoal(storedGoal);
    calculateTotalStudyTime(storedProgress);
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
    localStorage.setItem("progress", JSON.stringify(progress));
    localStorage.setItem("monthlyGoal", JSON.stringify(monthlyGoal));
  }, [subjects, progress, monthlyGoal]);

  const addSubject = () => {
    if (newSubject.trim() === "") return;
    const newSubjects = [
      ...subjects,
      { id: Date.now(), name: newSubject.trim() },
    ];
    setSubjects(newSubjects);
    setNewSubject("");
  };

  const deleteSubject = (id: number) => {
    const updatedSubjects = subjects.filter((subject) => subject.id !== id);
    setSubjects(updatedSubjects);
    setProgress(progress.filter((p) => p.subjectId !== id)); // Remove related progress
  };

  const addProgress = (subjectId: number, date: string, duration: number, content: string, note: string) => {
    const newProgress = [
      ...progress,
      { id: Date.now(), subjectId, date, duration, content, note },
    ];
    setProgress(newProgress);
    calculateTotalStudyTime(newProgress);
  };

  const deleteProgress = (id: number) => {
    const updatedProgress = progress.filter((p) => p.id !== id);
    setProgress(updatedProgress);
    calculateTotalStudyTime(updatedProgress);
  };

  const calculateTotalStudyTime = (progress: StudyProgress[]) => {
    const total = progress.reduce((sum, p) => sum + p.duration, 0);
    setTotalStudyTime(total);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Quản lý tiến độ học tập</h1>

      {/* Quản lý danh mục môn học */}
      <div>
        <h2>Danh mục môn học</h2>
        <input
          type="text"
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
          placeholder="Thêm môn học mới"
        />
        <button onClick={addSubject}>Thêm</button>
        <ul>
          {subjects.map((subject) => (
            <li key={subject.id}>
              {subject.name}{" "}
              <button onClick={() => deleteSubject(subject.id)}>Xóa</button>
            </li>
          ))}
        </ul>
      </div>

      {/* Quản lý tiến độ học tập */}
      <div>
        <h2>Tiến độ học tập</h2>
        {subjects.map((subject) => (
          <div key={subject.id}>
            <h3>{subject.name}</h3>
            <button
              onClick={() =>
                addProgress(
                  subject.id,
                  new Date().toISOString().split("T")[0],
                  2,
                  "Học bài mới",
                  "Không có ghi chú"
                )
              }
            >
              Thêm tiến độ mẫu
            </button>
            <ul>
              {progress
                .filter((p) => p.subjectId === subject.id)
                .map((p) => (
                  <li key={p.id}>
                    {p.date} - {p.duration} giờ - {p.content} - {p.note}{" "}
                    <button onClick={() => deleteProgress(p.id)}>Xóa</button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Thiết lập mục tiêu học tập */}
      <div>
        <h2>Mục tiêu học tập</h2>
        <input
          type="number"
          value={monthlyGoal}
          onChange={(e) => setMonthlyGoal(Number(e.target.value))}
          placeholder="Nhập mục tiêu giờ học"
        />
        <p>
          Tổng thời gian học: {totalStudyTime} giờ / Mục tiêu: {monthlyGoal} giờ
        </p>
        <p>
          {totalStudyTime >= monthlyGoal
            ? "Chúc mừng! Bạn đã đạt mục tiêu."
            : "Bạn chưa đạt mục tiêu."}
        </p>
      </div>
    </div>
  );
};

export default StudyTracker;