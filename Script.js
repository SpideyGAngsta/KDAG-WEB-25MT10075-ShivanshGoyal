const questions = [
    {
        question: "Which of the following is NOT a step in the data analytics process?",
        options: [
            { text: "Data Collection", correct: false},
            { text: "Data Cleaning", correct: false},
            { text: "Data Modeling", correct: false},
            { text: "Data Ignorance", correct: true}
        ]
    },
    {
        question: "In supervised machine learning, what does the algorithm learn from?",
        options: [
            { text: "Labeled Data", correct: true},
            { text: "Unlabeled Data", correct: false},
            { text: "Random Guessing", correct: false},
            { text: "None of the Above", correct: false}
        ]
    },
    {
        question: "Which metric is most commonly used to evaluate classification models?",
        options: [
            { text: "Root Mean Squared Error", correct: false},
            { text: "R-Squared", correct: false},
            { text: "Accuracy", correct: true},
            { text: "Mean Absolute Error", correct: false}
        ]
    },
    {
        question: "Which algorithm is an example of an unsupervised learning method?",
        options: [
            { text: "Linear Regression", correct: false},
            { text: "K-Means Clustering", correct: true},
            { text: "Logistic Regression", correct: false},
            { text: "Decision Trees", correct: false}
        ]
    },
    {
        question: "What is overfitting in machine learning?",
        options: [
            { text: "The model performs equally well on training and test data", correct: false},
            { text: "The model performs poorly on both training and test data", correct: false},
            { text: "The model ignores irrelevant features", correct: false},
            { text: "The model that performs well on training data but poorly on unseen data", correct: true}
        ]
    },
    {
        question: "Which of the following is a type of feature scaling?",
        options: [
            { text: "Normalization", correct: true},
            { text: "Aggregation", correct: false},
            { text: "Mean Imputation", correct: false},
            { text: "One-hot Encoding", correct: false}
        ]
    },
    {
        question: "In data analysis, what does a correlation coefficient close to 0 indicate?",
        options: [
            { text: "Strong positive correlation", correct: false},
            { text: "Strong negative correlation", correct: false},
            { text: "No correlation between variables", correct: true},
            { text: "Perfect correlation", correct: false}
        ]
    }
];

const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const nextButton = document.getElementById('next-button');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function resetState() {
    nextButton.style.display = "none";
    while (optionsElement.firstChild) {
        optionsElement.removeChild(optionsElement.firstChild);
    }
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");
        button.innerHTML = option.text;
        button.classList.add("option");
        optionsElement.appendChild(button);
        if (option.correct) {
            button.dataset.correct = option.correct;
        }

        button.addEventListener("click", selectOption);
    });
}

function selectOption(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    if (isCorrect) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("wrong");
    }
    Array.from(optionsElement.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    const showInfo = document.createElement("button");
    showInfo.innerHTML = `
                          Explanation 1:<font color = "#fff"> Data analytics involves collecting, cleaning, exploring, modeling, and interpreting data. Ignoring data is never a formal step in the process.
                          </font><br><br>
                          Explanation 2:<font color = "#fff"> Supervised learning requires labeled data, where both inputs and their correct outputs are provided, so the model can learn to predict outcomes.
                          </font><br><br>
                          Explanation 3:<font color = "#fff"> Accuracy measures the proportion of correct predictions made out of all predictions. It’s the most straightforward metric for classification, though others (precision, recall) are also used.
                          </font><br><br>
                          Explanation 4:<font color = "#fff"> Unsupervised learning deals with unlabeled data. K-means groups data points into clusters based on similarity, without needing predefined labels.
                          </font><br><br>
                          Explanation 5:<font color = "#fff"> Overfitting happens when a model learns the noise and details of the training set too well, failing to generalize to unseen data.
                          </font><br><br>
                          Explanation 6:<font color = "#fff"> Normalization is the process of rescaling features to a common range (such as 0 to 1) to ensure fair treatment in algorithms sensitive to scale.
                          </font><br><br>
                          Explanation 7:<font color = "#fff"> A correlation coefficient near 0 suggests there is little to no linear relationship between the two variables, though nonlinear relationships may still exist.
                          </font>`;
    showInfo.classList.add("option");
    optionsElement.appendChild(showInfo);
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}


function nextButtonHandler() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", ()=> {
    if (currentQuestionIndex < questions.length) {
        nextButtonHandler();
    } else {
        startQuiz();
    }
});


let bgVid = document.getElementById("background-video");
bgVid.playbackRate = 0.75;


startQuiz();