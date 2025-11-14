// Initialise variables
let score = 0;     // Player's score
let timeLeft = 60; // Initial time limit
let timer;         // Timer variable
let correctAnswer; // Store the correct answer separately
let streak = 0;    // Store answer streak

// Function to generate a math question 
function generateQuestion() {
    // Generate two random numbers
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    // Choose a random operator (+, -, or *)
    const operatorIndex = Math.floor(Math.random() * 3);

    // Calculate the correct answer based on the selected operator
    switch (operatorIndex) {
        case 0: 
            correctAnswer = num1 + num2;
            break;
        case 1: 
            correctAnswer = num1 - num2;
            break;
        case 2: 
            correctAnswer = num1 * num2;
            break;        
    }

    // Create the math expression and display it on the page
    const operator = ['+', '-', '*'][operatorIndex];
    const expression = `${num1} ${operator} ${num2}`;
    document.getElementById("question").textContent = expression;
}

// Function to start the timer
function startTimer() {
    timer = setInterval(function () {
        // Decrement the time left, update the displayed  time, and check if time is up
        timeLeft--;
        document.getElementById("time").textContent = timeLeft;
        if (timeLeft === 0) {
            // Stop the timer
            clearInterval(timer);
            document.getElementById("result").textContent = `Time's up! Your final score is ${score}`;
            // Disable input field
            document.getElementById("input").disabled = true;
            document.getElementById("submit-button").disabled = true;
        }
    }, 1000); // Update every 1 second
}

// Function to check the player's answer
function checkAnswer() {
    // Get the user's answer from the input field
    const userAnswer = parseFloat(document.getElementById("input").value);

    // Compare the user's answer to the correct answer
    if (userAnswer === correctAnswer) {
        score++;   // Increase score for correct answer
        streak++;  // Increase streak for correct answer

        // Update displayed score and streak
        document.getElementById("score").textContent = score;
        document.getElementById("top-score").textContent = score;
        document.getElementById("streak").textContent = streak;

        // Display feedback message
        document.getElementById("result").style.color = "Green";
        document.getElementById("result").textContent = "Correct!";
    } 
    else {
        streak = 0; // Reset streak when answer is wrong

        // Update displayed streak
        document.getElementById("streak").textContent = streak;

        // Display feedback message for incorrect answer
        document.getElementById("result").style.color = "Red";
        document.getElementById("result").textContent = 
            `Incorrect. The correct answer is ${correctAnswer}.`;
    }

    // Clear the input field after each answer
    document.getElementById("input").value = "";

    // Generate a new math question
    generateQuestion();
}

// Function to start the game
function startGame() {
    // Reset score first
    score = 0;

    // Reset streak value
    streak = 0;

    // Reset timer
    timeLeft = 60;

    // Update UI displays
    document.getElementById("score").textContent = score;
    document.getElementById("top-score").textContent = score; // shows accumulated score
    document.getElementById("streak").textContent = streak;
    document.getElementById("time").textContent = timeLeft;

    // Re-enable input fields and buttons
    document.getElementById("input").disabled = false;
    document.getElementById("submit-button").disabled = false;

    // Clear previous answer input
    document.getElementById("input").value = "";

    // Clear previous result text
    document.getElementById("result").textContent = "";

    // Start the timer and generate the first question
    startTimer();
    generateQuestion();
}

// Start the game when the page loads
startGame();