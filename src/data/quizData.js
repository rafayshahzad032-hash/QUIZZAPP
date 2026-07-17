// src/data/quizData.js
export const quizData = {
  html: {
    title: "HTML5 Structure",
    icon: "🌐",
    gradient: "from-orange-500 to-amber-600",
    questions: [
      { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Language", "Hyper Tool Multi Language"], answer: 0 },
      { q: "Which tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
      { q: "Choose the correct HTML element for the largest heading:", options: ["<heading>", "<h6>", "<h1>", "<head>"], answer: 2 }
    ]
  },
  css: {
    title: "Advanced CSS3 & Tailwind",
    icon: "🎨",
    gradient: "from-blue-500 to-indigo-600",
    questions: [
      { q: "What is the default value of the position property?", options: ["absolute", "relative", "static", "fixed"], answer: 2 },
      { q: "Which Tailwind utility class applies a dark background?", options: ["bg-black", "dark-bg", "background-dark", "color-dark"], answer: 0 },
      { q: "Which property controls the text size in CSS?", options: ["text-style", "font-size", "text-size", "font-style"], answer: 1 }
    ]
  },
  javascript: {
    title: "Modern JavaScript (ES6+)",
    icon: "⚡",
    gradient: "from-yellow-400 to-amber-500",
    questions: [
      { q: "Which keyword is used to declare a block-scoped variable that can be reassigned?", options: ["var", "const", "let", "define"], answer: 2 },
      { q: "What does JSON stand for?", options: ["JavaScript Object Notation", "Java Object Name", "JavaScript Online Node", "Just Simple Object Notation"], answer: 0 }
    ]
  }
};