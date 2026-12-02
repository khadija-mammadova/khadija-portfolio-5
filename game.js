document.addEventListener("DOMContentLoaded", () => {
  let score = 0;
  let missions = 0;

  function addPoints(points) {
    score += points;
    missions += 1;
    document.querySelector("#score").textContent = score;
    document.querySelector("#missions").textContent = missions;
    document.querySelector("#badge").textContent =
      score >= 50 ? "Multiverse Master" :
      score >= 20 ? "Pattern Seeker" :
      score >= 10 ? "Curious Explorer" : "Rookie Explorer";
  }

  const matchButton = document.querySelector("#generate-match");
  if (matchButton) {
    matchButton.addEventListener("click", () => {
      const match = gameData.matches[Math.floor(Math.random() * gameData.matches.length)];
      document.querySelector("#match-quote").textContent = match.quote;
      document.querySelector("#match-fact").textContent = match.fact;
      document.querySelector("#match-connection").textContent = match.connection;
      addPoints(1);
    });
  }

  let category = "cinema";
  let index = 0;
  let answered = false;
  const tabs = [...document.querySelectorAll(".tab")];
  const question = document.querySelector("#question");
  if (question) {
    const answers = document.querySelector("#answers");
    const feedback = document.querySelector("#feedback");
    const next = document.querySelector("#next-question");

    function renderQuestion() {
      answered = false;
      const set = gameData.questionSets[category];
      const item = set.items[index];
      document.querySelector("#quiz-category").textContent = set.label;
      question.textContent = item.question;
      feedback.textContent = "Choose an answer to earn points.";
      next.disabled = true;
      answers.replaceChildren();

      item.answers.forEach((choice, choiceIndex) => {
        const button = document.createElement("button");
        button.className = "answer";
        button.textContent = choice;
        button.addEventListener("click", () => chooseAnswer(choiceIndex));
        answers.appendChild(button);
      });
    }

    function chooseAnswer(choiceIndex) {
      if (answered) return;
      answered = true;
      const item = gameData.questionSets[category].items[index];
      [...answers.children].forEach((button, buttonIndex) => {
        button.disabled = true;
        if (buttonIndex === item.correct) button.classList.add("correct");
        else if (buttonIndex === choiceIndex) button.classList.add("wrong");
      });
      if (choiceIndex === item.correct) {
        feedback.textContent = "Correct! " + item.explanation;
        addPoints(10);
      } else {
        feedback.textContent = "Not quite. " + item.explanation;
      }
      next.disabled = false;
    }

    tabs.forEach(tab => tab.addEventListener("click", () => {
      tabs.forEach(item => item.classList.toggle("active", item === tab));
      category = tab.dataset.tab;
      index = 0;
      renderQuestion();
    }));
    next.addEventListener("click", () => {
      index = (index + 1) % gameData.questionSets[category].items.length;
      renderQuestion();
    });
    renderQuestion();
  }
});
