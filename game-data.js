const gameData = {
  matches: [
    {
      quote: "“The universe is under no obligation to make sense to you.”",
      fact: "The Fibonacci sequence is formed by adding the two previous numbers to get the next.",
      connection: "Like a complex story, a simple rule can create patterns that unfold in surprising ways."
    },
    {
      quote: "“Do not go gentle into that good night.”",
      fact: "The Golden Ratio is approximately 1.618 and is often studied in geometry and design.",
      connection: "Both invite us to look for structure, rhythm, and meaning in the world around us."
    },
    {
      quote: "“It's not who I am underneath, but what I do that defines me.”",
      fact: "A truth table lists every possible input combination for a logic operation.",
      connection: "In stories and circuits alike, what matters is how a system responds to its choices or inputs."
    }
  ],
  questionSets: {
    cinema: {
      label: "CINEMA TRIVIA",
      items: [
        { question: "Which film features the fictional planet Miller's Planet?", answers: ["The Dark Knight", "Interstellar", "The Lord of the Rings"], correct: 1, explanation: "Miller's Planet appears in Christopher Nolan's Interstellar." },
        { question: "Which series follows Walter White?", answers: ["Breaking Bad", "Sherlock", "The Crown"], correct: 0, explanation: "Breaking Bad follows chemistry teacher Walter White." },
        { question: "Who wrote The Lord of the Rings?", answers: ["Frank Herbert", "J. R. R. Tolkien", "George Orwell"], correct: 1, explanation: "J. R. R. Tolkien wrote The Lord of the Rings." }
      ]
    },
    science: {
      label: "MATH & SCIENCE",
      items: [
        { question: "What comes next: 1, 1, 2, 3, 5, ...?", answers: ["6", "8", "10"], correct: 1, explanation: "The next term is 3 + 5 = 8." },
        { question: "What is the approximate value of the Golden Ratio?", answers: ["1.618", "2.718", "3.142"], correct: 0, explanation: "The Golden Ratio is approximately 1.618." },
        { question: "Which logic gate outputs 1 only when both inputs are 1?", answers: ["OR", "NOT", "AND"], correct: 2, explanation: "An AND gate is true only when both inputs are true." }
      ]
    },
    skills: {
      label: "SKILL UNLOCKER",
      items: [
        { question: "Which project explores AND, OR, and NOT operations?", answers: ["Logic Gates Project", "Math Foundations", "Web Coding with AI"], correct: 0, explanation: "Logic gates are the focus of the first project." },
        { question: "Which skill helps organize the steps needed to solve a problem?", answers: ["Guessing", "Mathematical reasoning", "Ignoring patterns"], correct: 1, explanation: "Mathematical reasoning helps explain and justify a solution." },
        { question: "Which trio builds a portfolio like this?", answers: ["HTML, CSS, JavaScript", "Python, Excel, SQL", "C, Rust, Swift"], correct: 0, explanation: "HTML structures content, CSS styles it, and JavaScript adds interaction." }
      ]
    }
  }
};
