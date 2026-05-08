/**
 * NoteMind 서비스를 위한 Mock 데이터 정의
 */

// 통계 데이터
export const stats = [
  { label: "Today's Notes", value: "3", subValue: "+1 since yesterday", color: "from-blue-500 to-cyan-500" },
  { label: "Total Summaries", value: "28", subValue: "Across 6 subjects", color: "from-purple-500 to-pink-500" },
  { label: "Quiz Accuracy", value: "85%", subValue: "Top 10% of students", color: "from-orange-500 to-red-500" },
  { label: "Study Streak", value: "12", subValue: "Days in a row", color: "from-emerald-500 to-teal-500" },
];

// 차트 데이터 (주간 학습 추이)
export const chartData = [
  { name: "Mon", notes: 2, quizzes: 5 },
  { name: "Tue", notes: 5, quizzes: 12 },
  { name: "Wed", notes: 3, quizzes: 8 },
  { name: "Thu", notes: 8, quizzes: 15 },
  { name: "Fri", notes: 6, quizzes: 10 },
  { name: "Sat", notes: 4, quizzes: 6 },
  { name: "Sun", notes: 7, quizzes: 14 },
];

// 최근 노트 목록
export const recentNotes = [
  {
    id: "1",
    title: "Introduction to Calculus",
    subject: "Mathematics",
    date: "2024.05.08",
    summary: "Calculus is the mathematical study of continuous change...",
    keywords: ["Derivative", "Integral", "Limit"],
  },
  {
    id: "2",
    title: "Organic Chemistry: Alkanes",
    subject: "Chemistry",
    date: "2024.05.07",
    summary: "Alkanes are saturated hydrocarbons containing only single bonds...",
    keywords: ["Hydrocarbon", "Alkane", "Isomerism"],
  },
  {
    id: "3",
    title: "Modern World History",
    subject: "History",
    date: "2024.05.05",
    summary: "The impact of the Industrial Revolution on urban societies...",
    keywords: ["Revolution", "Industry", "Urbanization"],
  },
];
