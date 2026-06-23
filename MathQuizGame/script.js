/**
 * Starts the quiz by setting the difficulty level, generating questions, initializing the score,
 * and displaying the first question.
 * @param {string} level - The difficulty level of the quiz ('beginner', 'intermediate', or 'advanced').
 * @return {void}
 */
function startQuiz(level) {
    difficulty = level;
    questions = generateQuestions();
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById('difficulty-selection').style.display = 'none';
    document.getElementById('quiz').style.display = 'block';
    showQuestion();
}

/**
 * Generates quiz questions based on the selected difficulty level.
 * @return {Array<Object>} An array of question objects where each object contains a `question` string and an `answer` number.
 */
function generateQuestions() {
    const ranges = {
        beginner: [-50, 50],
        intermediate: [-1000, 1000],
        advanced: [-10000, 10000]
    };
    const operators = ['+', '-', '*', '/'];
    const quizQuestions = [];
    
    for (let i = 0; i < 10; i++) {
        const operator = operators[Math.floor(Math.random() * operators.length)];
        const [min, max] = ranges[difficulty];
        const operand1 = Math.floor(Math.random() * (max - min + 1)) + min;
        let operand2 = Math.floor(Math.random() * (max - min + 1)) + min;
        let answer;

        if (operator === '/') {
            while (operand2 === 0) operand2 = Math.floor(Math.random() * (max - min + 1)) + min; // Avoid division by zero
            answer = Math.round((operand1 / operand2) * 100) / 100; // Round to 2 decimal places
        } else if (operator === '*') {
            answer = operand1 * operand2;
        } else if (operator === '-') {
            answer = operand1 - operand2;
        } else {
            answer = operand1 + operand2;
        }

        quizQuestions.push({ question: `${operand1} ${operator} ${operand2}`, answer });
    }
    return quizQuestions;
}

/**
 * Displays the current question to the user.
 * @return {void}
 */
function showQuestion() {
    const questionElement = document.getElementById('question');
    questionElement.textContent = `Question ${currentQuestionIndex + 1}: ${questions[currentQuestionIndex].question} = ?`;
    document.getElementById('answer').value = '';
    document.getElementById('feedback').textContent = '';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('score').textContent = `Score: ${score}/${10}`;
}

/**
 * Validates the user's answer and provides feedback. Updates the score if the answer is correct.
 * @return {void}
 */
function submitAnswer() {
    const userAnswer = parseFloat(document.getElementById('answer').value);
    const correctAnswer = questions[currentQuestionIndex].answer;
    const feedback = document.getElementById('feedback');

    if (userAnswer === correctAnswer) {
        feedback.textContent = 'Correct!';
        score++;
    } else {
        feedback.textContent = `Incorrect. The correct answer was ${correctAnswer}.`;
    }
    document.getElementById('next-btn').style.display = 'block';
}

/**
 * Moves to the next question or shows the quiz result if it was the last question.
 * @return {void}
 */
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < 10) {
        showQuestion();
    } else {
        showResult();
    }
}

/**
 * Displays the final quiz result including the total score.
 * @return {void}
 */
function showResult() {
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('result').style.display = 'block';
    document.getElementById('final-score').textContent = `You got ${score} out of 10 correct!`;
}

/**
 * Restarts the quiz by reinitializing the questions, score, and UI.
 * @return {void}
 */
function tryAgain() {
    document.getElementById('result').style.display = 'none';
    questions = generateQuestions();
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById('quiz').style.display = 'block';
    showQuestion();
}