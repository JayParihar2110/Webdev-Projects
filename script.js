document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById("start-btn");
    const nextBtn = document.getElementById("next-btn");
    const restartBtn = document.getElementById("restart-btn");
    const questionContainer = document.getElementById("question-container");
    const questionText = document.getElementById("question-text");
    const choicesList = document.getElementById("choices-list");
    const resultContainer = document.getElementById("result-container");
    const scoreDisplay = document.getElementById("score");

    const questions = [
      {
        question: "What is the capital of France?",
        choices: ["Paris", "London", "Berlin", "Madrid"],
        answer: "Paris",
      },
      {
        question: "Which planet is known as the Red Planet?",
        choices: ["Mars", "Venus", "Jupiter", "Saturn"],
        answer: "Mars",
      },
      {
        question: "Who wrote 'Hamlet'?",
        choices: [
          "Charles Dickens",
          "Jane Austen",
          "William Shakespeare",
          "Mark Twain",
        ],
        answer: "William Shakespeare",
      },
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', () => {
      currentQuestionIndex++;
      if (currentQuestionIndex < questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    });

    restartBtn.addEventListener('click', () => {
      score = 0;
      currentQuestionIndex = 0;
      resultContainer.classList.add('hidden');
      startBtn.classList.remove('hidden');
    });

    function startQuiz() {
      startBtn.classList.add('hidden');
      resultContainer.classList.add('hidden');
      questionContainer.classList.remove('hidden');
      score = 0;
      currentQuestionIndex = 0;
      showQuestion();
    }

    function showQuestion() {
      nextBtn.classList.add('hidden');
      questionText.textContent = questions[currentQuestionIndex].question;
      choicesList.innerHTML = ""; // clear previous choices
      questions[currentQuestionIndex].choices.forEach(choice => {
        const li = document.createElement('li');
        li.textContent = choice;
        li.style.cursor = "pointer";
        li.addEventListener('click', () => selectAnswer(li, choice));
        choicesList.appendChild(li);
      });
    }

    function selectAnswer(selectedLi, choice) {
      const correctAnswer = questions[currentQuestionIndex].answer;
      
      // Disable all choices so no further clicking
      Array.from(choicesList.children).forEach(li => {
        li.style.pointerEvents = 'none';
        if (li.textContent === correctAnswer) {
          li.style.color = 'green';
          li.style.fontWeight = 'bold';
        }
      });

      // Mark selected answer red if incorrect
      if (choice !== correctAnswer) {
        selectedLi.style.color = 'red';
      } else {
        score++;
      }

      nextBtn.classList.remove("hidden");
    }

    function showResult() {
      questionContainer.classList.add('hidden');
      resultContainer.classList.remove('hidden');
      scoreDisplay.textContent = `${score} out of ${questions.length}`;
    }
});


