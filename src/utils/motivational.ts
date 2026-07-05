export const MOTIVATIONAL_MESSAGES: string[] = [
  "Your competitors are studying right now. Don't let them win.",
  "One chapter today saves one week of struggle later.",
  "Small progress every day leads to big results.",
  "Discipline is choosing what you want most over what you want now.",
  "The pain of discipline is nothing compared to the pain of regret.",
  "Every minute you study brings you closer to IIT.",
  "Your dream IIT is waiting for you. Go get it.",
  "Someone somewhere is working harder than you. Outwork them.",
  "This moment of focus is an investment in your future.",
  "JEE is not about intelligence. It's about consistency.",
  "The only way to fail is to stop trying.",
  "Success is the sum of small efforts repeated day in and day out.",
  "Your future self will thank you for this sacrifice.",
  "Don't let a moment of weakness waste months of effort.",
  "You've come too far to give up now.",
  "Champions are made in silence, when no one is watching.",
  "The harder you work, the luckier you get.",
  "Excellence is not a skill. It's an attitude.",
  "Study now. Celebrate later.",
  "Your only competition is yourself from yesterday.",
  "Focus is the key that unlocks the door to IIT.",
  "Every problem you solve today is a step closer to your rank.",
  "Don't count the days. Make the days count.",
  "The best time to start was yesterday. The next best time is now.",
  "Short-term pain for long-term gain.",
  "While you scroll, others enroll. Choose wisely.",
  "Your phone is a tool. Don't let it become your master.",
  "Distractions are the thieves of dreams.",
  "One more hour. One more chapter. One more step.",
  "Great things never come from comfort zones.",
  "The secret to getting ahead is getting started.",
  "Discipline beats motivation every single time.",
  "You don't need to be extreme. Just consistent.",
  "Focus on being productive instead of busy.",
  "Your attention is your superpower. Use it wisely.",
  "The distance between dreams and reality is called discipline.",
  "Success doesn't come from what you do occasionally. It comes from what you do consistently.",
  "Push yourself because no one else is going to do it for you.",
  "The only person you are destined to become is the person you decide to be.",
  "Study hard. Stay humble. Let your rank speak.",
  "Your JEE rank is waiting. Are you working for it?",
  "Every second counts. Make them count.",
  "IIT is not a dream. It's a plan. Execute it.",
  "Be the student who never gives up.",
  "The library is your battlefield. Conquer it.",
  "Focus is not about saying yes to studying. It's about saying no to distractions.",
  "Your concentration today determines your selection tomorrow.",
  "Studying is not punishment. It's preparation for greatness.",
  "The top rankers weren't smarter. They were more consistent.",
  "Every question you solve removes one doubt from the exam hall.",
];

export function getRandomMotivation(): string {
  return MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)];
}

export const PHYSICS_MOTIVATION: string[] = [
  "Physics is the poetry of the universe. Understand it.",
  "Newton didn't get distracted. Neither should you.",
  "Every law of physics follows discipline. So should you.",
  "Electrodynamics is complex, but your focus should be simple.",
  "Master mechanics, master the exam.",
];

export const CHEMISTRY_MOTIVATION: string[] = [
  "Chemistry is about reactions. Your reaction to distractions should be NO.",
  "Organic chemistry needs practice. So does focus.",
  "Periodic table is memorized through repetition. So is success.",
  "Mole concept is easy. Staying focused is easier.",
  "Chemical bonding is strong. Make your focus bond stronger.",
];

export const MATHS_MOTIVATION: string[] = [
  "Mathematics rewards the focused mind.",
  "Calculus is about limits. Don't limit your potential.",
  "Every integral has a solution. So does every problem.",
  "Algebra is logical. Be logical about your time.",
  "Geometry shapes your mind. Shape your future.",
];

export function getSubjectMotivation(subject: string): string {
  const lower = subject.toLowerCase();
  if (lower.includes('physics')) return PHYSICS_MOTIVATION[Math.floor(Math.random() * PHYSICS_MOTIVATION.length)];
  if (lower.includes('chem')) return CHEMISTRY_MOTIVATION[Math.floor(Math.random() * CHEMISTRY_MOTIVATION.length)];
  if (lower.includes('math')) return MATHS_MOTIVATION[Math.floor(Math.random() * MATHS_MOTIVATION.length)];
  return getRandomMotivation();
}
