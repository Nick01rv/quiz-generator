const quizContainer = document.getElementById("quiz");
const resultContainer = document.getElementById("result");
const submitBtn = document.getElementById("submit-btn");

// 🔹 Линк към JSON файла с въпроси
// (Можеш да го смениш с твой линк – примерно GitHub, JSONBin, Firebase и т.н.)
const questionsUrl = "https://raw.githubusercontent.com/openai/gpt-datasets/main/demo/questions.json";

// Зареждане на въпросите от интернет
fetch(questionsUrl)
  .then(res => res.json())
  .then(data => {
    buildQuiz(data);
    submitBtn.addEventListener("click", () => showResults(data));
  })
  .catch(err => {
    quizContainer.innerHTML = "<p style='color:red;'>❌ Грешка при зареждане на въпросите!</p>";
    console.error(err);
  });

function buildQuiz(questions) {
  quizContainer.innerHTML = questions.map((q, i) => `
    <div class="question">
      <p><b>${i + 1}. ${q.question}</b></p>
      <div class="answers">
        ${q.answers.map((a, j) => `
          <label>
            <input type="radio" name="q${i}" value="${j}">
            ${a}
          </label>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function showResults(questions) {
  const answers = quizContainer.querySelectorAll(".answers");
  let score = 0;

  questions.forEach((q, i) => {
    const selected = answers[i].querySelector("input:checked");
    const labels = answers[i].querySelectorAll("label");

    if (!selected) return;

    const selectedIndex = parseInt(selected.value);

    if (selectedIndex === q.correct) {
      labels[selectedIndex].classList.add("correct", "tick");
      score++;
    } else {
      labels[selectedIndex].classList.add("wrong", "cross");
      labels[q.correct].classList.add("correct", "tick");
    }
  });

  resultContainer.innerHTML = `<p>✨ Точки: <b>${score}</b> от ${questions.length}</p>`;
}
