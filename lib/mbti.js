export const QUESTIONS = [
  { id: 0, dim: "EI", text: "At social events, you tend to...", a: "Interact with many people, including strangers", b: "Spend time with a few people you know well", aVal: "E", bVal: "I" },
  { id: 1, dim: "EI", text: "After an exhausting week, you recharge by...", a: "Going out — being around people energizes you", b: "Staying in — you need solitude to recover", aVal: "E", bVal: "I" },
  { id: 2, dim: "EI", text: "When working through a problem, you prefer to...", a: "Think out loud and bounce ideas off others", b: "Reflect internally before sharing your thoughts", aVal: "E", bVal: "I" },
  { id: 3, dim: "EI", text: "People who just met you would say you seem...", a: "Open and easy to get to know quickly", b: "Reserved until you feel comfortable", aVal: "E", bVal: "I" },
  { id: 4, dim: "NS", text: "You are more naturally drawn to...", a: "Abstract theories, patterns, and future possibilities", b: "Concrete facts, details, and present realities", aVal: "N", bVal: "S" },
  { id: 5, dim: "NS", text: "When solving a problem, you prefer...", a: "Exploring unconventional ideas and new angles", b: "Applying tried-and-tested, proven methods", aVal: "N", bVal: "S" },
  { id: 6, dim: "NS", text: "You are more inspired by...", a: "What could be — imagining new possibilities", b: "What is — understanding and improving what exists", aVal: "N", bVal: "S" },
  { id: 7, dim: "NS", text: "Others would describe your thinking as more...", a: "Imaginative, conceptual, and future-focused", b: "Practical, grounded, and detail-oriented", aVal: "N", bVal: "S" },
  { id: 8, dim: "TF", text: "When making a difficult decision, you rely more on...", a: "Logic, analysis, and objective criteria", b: "Personal values, empathy, and how people will feel", aVal: "T", bVal: "F" },
  { id: 9, dim: "TF", text: "You believe it is more important to be...", a: "Honest and fair, even if it causes discomfort", b: "Tactful and compassionate, preserving feelings", aVal: "T", bVal: "F" },
  { id: 10, dim: "TF", text: "In a disagreement, you naturally focus on...", a: "Finding the most logical and correct answer", b: "Understanding everyone's feelings and maintaining harmony", aVal: "T", bVal: "F" },
  { id: 11, dim: "TF", text: "You trust more in...", a: "Objective data and consistent reasoning", b: "Emotional intuition and understanding people", aVal: "T", bVal: "F" },
  { id: 12, dim: "JP", text: "You prefer your daily life to be...", a: "Structured, planned, and predictable", b: "Spontaneous, flexible, and open-ended", aVal: "J", bVal: "P" },
  { id: 13, dim: "JP", text: "You feel most at ease when...", a: "Decisions are made and you can move forward", b: "Options are still open and nothing is final", aVal: "J", bVal: "P" },
  { id: 14, dim: "JP", text: "You typically work best...", a: "With a clear plan and defined milestones", b: "Adapting and improvising as you go", aVal: "J", bVal: "P" },
  { id: 15, dim: "JP", text: "When it comes to deadlines, you tend to...", a: "Finish well ahead of time — last-minute stress is uncomfortable", b: "Thrive under pressure — deadlines spark your best work", aVal: "J", bVal: "P" },
]

export function calculateMBTI(answers) {
  const s = { E: 0, I: 0, N: 0, S: 0, T: 0, F: 0, J: 0, P: 0 }
  QUESTIONS.forEach((q, i) => {
    if (answers[i] === "a") s[q.aVal]++
    else if (answers[i] === "b") s[q.bVal]++
  })
  return (s.E >= s.I ? "E" : "I") + (s.N >= s.S ? "N" : "S") + (s.T >= s.F ? "T" : "F") + (s.J >= s.P ? "J" : "P")
}

export const TYPES = {
  INTJ: { name: "The Architect",      desc: "Strategic, independent, and visionary. You see the world as a system to be optimized.", color: "#B57BF5" },
  INTP: { name: "The Thinker",        desc: "Curious, inventive, and logical. You love exploring ideas more than almost anything.", color: "#5DD8E8" },
  ENTJ: { name: "The Commander",      desc: "Bold, decisive, and natural-born leader. You see inefficiency and know how to fix it.", color: "#F0A558" },
  ENTP: { name: "The Debater",        desc: "Quick-witted and entrepreneurial. You love challenging assumptions and finding new angles.", color: "#5DD8E8" },
  INFJ: { name: "The Advocate",       desc: "Insightful, purposeful, and deeply empathetic. You seek meaning in everything.", color: "#B57BF5" },
  INFP: { name: "The Mediator",       desc: "Idealistic, creative, and deeply in touch with your values. You want to make the world better.", color: "#E86C8F" },
  ENFJ: { name: "The Protagonist",    desc: "Charismatic, organized, and inspiring. You naturally draw people toward a shared vision.", color: "#5DE8A0" },
  ENFP: { name: "The Campaigner",     desc: "Enthusiastic, creative, and sociable. You see life as full of exciting possibilities.", color: "#F0A558" },
  ISTJ: { name: "The Logistician",    desc: "Responsible, thorough, and reliable. You believe in doing things right the first time.", color: "#5DD8E8" },
  ISFJ: { name: "The Defender",       desc: "Warm, caring, and deeply loyal. You quietly support the people you love.", color: "#E86C8F" },
  ESTJ: { name: "The Executive",      desc: "Organized, decisive, and principled. You believe in clear structures and follow-through.", color: "#F0A558" },
  ESFJ: { name: "The Consul",         desc: "Caring, social, and tradition-oriented. Connection and community drive you.", color: "#5DE8A0" },
  ISTP: { name: "The Virtuoso",       desc: "Observant, analytical, and action-oriented. You learn by doing and doing well.", color: "#5DD8E8" },
  ISFP: { name: "The Adventurer",     desc: "Artistic, sensitive, and spontaneous. You express yourself through what you create.", color: "#B57BF5" },
  ESTP: { name: "The Entrepreneur",   desc: "Energetic, perceptive, and direct. You thrive in fast-moving, high-stakes situations.", color: "#F0A558" },
  ESFP: { name: "The Entertainer",    desc: "Spontaneous, fun-loving, and warm. You make every room more alive just by being in it.", color: "#E86C8F" },
}
