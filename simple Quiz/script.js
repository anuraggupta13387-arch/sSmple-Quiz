const qun = [
  {
    qun: "What is JavaScript?",
    ans: [
      { text: "A programming language", correct: true },
      { text: "A database", correct: false },
      { text: "An operating system", correct: false },
      { text: "A web browser", correct: false },
    ],
  },

  {
    qun: "Which keyword is used to declare a variable in JavaScript?",
    ans: [
      { text: "var", correct: false },
      { text: "let", correct: false },
      { text: "const", correct: false },
      { text: "All of the above", correct: true },
    ],
  },

  {
    qun: "Which symbol is used for a single-line comment in JavaScript?",
    ans: [
      { text: "//", correct: true },
      { text: "/*", correct: false },
      { text: "#", correct: false },
      { text: "<!--", correct: false },
    ],
  },

  {
    qun: "Which keyword is used to create a constant variable?",
    ans: [
      { text: "var", correct: false },
      { text: "let", correct: false },
      { text: "const", correct: true },
      { text: "constant", correct: false },
    ],
  },

  {
    qun: "Which data type is used to store true or false?",
    ans: [
      { text: "String", correct: false },
      { text: "Boolean", correct: true },
      { text: "Number", correct: false },
      { text: "Object", correct: false },
    ],
  },

  {
    qun: "What is the output of typeof null?",
    ans: [
      { text: "null", correct: false },
      { text: "undefined", correct: false },
      { text: "object", correct: true },
      { text: "boolean", correct: false },
    ],
  },

  {
    qun: "Which operator checks both value and data type?",
    ans: [
      { text: "==", correct: false },
      { text: "=", correct: false },
      { text: "===", correct: true },
      { text: "!=", correct: false },
    ],
  },

  {
    qun: "Which operator is used to assign a value?",
    ans: [
      { text: "==", correct: false },
      { text: "=", correct: true },
      { text: "===", correct: false },
      { text: "=>", correct: false },
    ],
  },

  {
    qun: "Which method is used to add an element at the end of an array?",
    ans: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "unshift()", correct: false },
    ],
  },

  {
    qun: "Which method removes the last element from an array?",
    ans: [
      { text: "push()", correct: false },
      { text: "pop()", correct: true },
      { text: "shift()", correct: false },
      { text: "slice()", correct: false },
    ],
  },

  {
    qun: "Which method adds an element at the beginning of an array?",
    ans: [
      { text: "push()", correct: false },
      { text: "pop()", correct: false },
      { text: "unshift()", correct: true },
      { text: "shift()", correct: false },
    ],
  },

  {
    qun: "Which method removes the first element from an array?",
    ans: [
      { text: "shift()", correct: true },
      { text: "pop()", correct: false },
      { text: "push()", correct: false },
      { text: "slice()", correct: false },
    ],
  },

  {
    qun: "Which method creates a new array by transforming each element?",
    ans: [
      { text: "filter()", correct: false },
      { text: "map()", correct: true },
      { text: "reduce()", correct: false },
      { text: "forEach()", correct: false },
    ],
  },

  {
    qun: "Which method is used to filter array elements?",
    ans: [
      { text: "map()", correct: false },
      { text: "filter()", correct: true },
      { text: "reduce()", correct: false },
      { text: "findIndex()", correct: false },
    ],
  },

  {
    qun: "Which method is used to calculate a single value from an array?",
    ans: [
      { text: "map()", correct: false },
      { text: "filter()", correct: false },
      { text: "reduce()", correct: true },
      { text: "forEach()", correct: false },
    ],
  },

  {
    qun: "Which keyword is used to define a function?",
    ans: [
      { text: "function", correct: true },
      { text: "def", correct: false },
      { text: "func", correct: false },
      { text: "method", correct: false },
    ],
  },

  {
    qun: "What is an arrow function?",
    ans: [
      { text: "A shorter syntax for writing functions", correct: true },
      { text: "A loop", correct: false },
      { text: "An object", correct: false },
      { text: "A data type", correct: false },
    ],
  },

  {
    qun: "Which keyword is used to return a value from a function?",
    ans: [
      { text: "get", correct: false },
      { text: "return", correct: true },
      { text: "send", correct: false },
      { text: "value", correct: false },
    ],
  },

  {
    qun: "What does DOM stand for?",
    ans: [
      { text: "Document Object Model", correct: true },
      { text: "Data Object Model", correct: false },
      { text: "Document Oriented Model", correct: false },
      { text: "Digital Object Model", correct: false },
    ],
  },

  {
    qun: "Which method selects an element by its ID?",
    ans: [
      { text: "getElementById()", correct: true },
      { text: "getElementByClass()", correct: false },
      { text: "queryId()", correct: false },
      { text: "selectId()", correct: false },
    ],
  },

  {
    qun: "Which method selects the first element matching a CSS selector?",
    ans: [
      { text: "querySelector()", correct: true },
      { text: "querySelectorAll()", correct: false },
      { text: "getSelector()", correct: false },
      { text: "select()", correct: false },
    ],
  },

  {
    qun: "Which method selects all elements matching a CSS selector?",
    ans: [
      { text: "querySelector()", correct: false },
      { text: "querySelectorAll()", correct: true },
      { text: "getAll()", correct: false },
      { text: "selectAll()", correct: false },
    ],
  },

  {
    qun: "Which method is used to add an event listener?",
    ans: [
      { text: "addEventListener()", correct: true },
      { text: "addEvent()", correct: false },
      { text: "listenEvent()", correct: false },
      { text: "eventListener()", correct: false },
    ],
  },

  {
    qun: "What does JSON stand for?",
    ans: [
      { text: "JavaScript Object Notation", correct: true },
      { text: "Java Standard Object Notation", correct: false },
      { text: "JavaScript Online Network", correct: false },
      { text: "JavaScript Object Network", correct: false },
    ],
  },

  {
    qun: "Which method converts a JavaScript object into a JSON string?",
    ans: [
      { text: "JSON.parse()", correct: false },
      { text: "JSON.stringify()", correct: true },
      { text: "JSON.convert()", correct: false },
      { text: "JSON.toString()", correct: false },
    ],
  },

  {
    qun: "Which method converts a JSON string into a JavaScript object?",
    ans: [
      { text: "JSON.parse()", correct: true },
      { text: "JSON.stringify()", correct: false },
      { text: "JSON.convert()", correct: false },
      { text: "JSON.object()", correct: false },
    ],
  },

  {
    qun: "What is a Promise in JavaScript?",
    ans: [
      {
        text: "An object representing eventual completion or failure of an operation",
        correct: true,
      },
      { text: "A loop", correct: false },
      { text: "A variable", correct: false },
      { text: "A CSS property", correct: false },
    ],
  },

  {
    qun: "Which keyword is used with a Promise to handle resolved values?",
    ans: [
      { text: "await", correct: false },
      { text: "then", correct: true },
      { text: "wait", correct: false },
      { text: "resolve", correct: false },
    ],
  },

  {
    qun: "Which keywords are commonly used with async operations?",
    ans: [
      { text: "async and await", correct: true },
      { text: "wait and async", correct: false },
      { text: "promise and wait", correct: false },
      { text: "async and return", correct: false },
    ],
  },

  {
    qun: "What is closure in JavaScript?",
    ans: [
      {
        text: "A function that remembers variables from its outer scope",
        correct: true,
      },
      { text: "A loop that never ends", correct: false },
      { text: "A method for closing the browser", correct: false },
      { text: "A type of array", correct: false },
    ],
  },
];

const questionelement = document.getElementById("qun");
const answerButtons = document.getElementById("ansbtn");
const nextButton = document.getElementById("next-btn");

let currentquestionindex = 0;
let score = 0;

function startQuiz() {
  currentquestionindex = 0;
  score = 0;

  nextButton.innerHTML = "Next";

  showQuestion();
}

function showQuestion() {
  resetState();

  let currentQuestion = qun[currentquestionindex];

  let questionNo = currentquestionindex + 1;

  questionelement.innerHTML = questionNo + ". " + currentQuestion.qun;

  currentQuestion.ans.forEach((answer) => {
    const button = document.createElement("button");

    button.innerHTML = answer.text;

    button.classList.add("btn");

    answerButtons.appendChild(button);

    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }

    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";

  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;

  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }

    button.disabled = true;
  });

  nextButton.style.display = "block";
}

function showScore() {
  resetState();

  questionelement.innerHTML = `You Scored ${score} out of ${qun.length} ✌︎︎ `;

  nextButton.innerHTML = "Play Again";

  nextButton.style.display = "block";
}

function handleNextButton() {
  currentquestionindex++;

  if (currentquestionindex < qun.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentquestionindex < qun.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
