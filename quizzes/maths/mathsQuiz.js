// All questions for Maths quiz and their corresponding answers //
const questions = [
	{
		question: 'What is the name of an angle between 180 and 360 degrees?',
		answers: [
			{choice: 'Tangent', correct: 'no'},
			{choice: 'Acute', correct: 'no'},
			{choice: 'Obtuse', correct: 'no'},
			{choice: 'Reflex', correct: 'yes'}
		]
	},
	{
		question: 'How many lines are needed to sketch a cube?',
		answers: [
			{choice: '7', correct: 'no'},
			{choice: '8', correct: 'no'},
			{choice: '9', correct: 'yes'},
			{choice: '10', correct: 'no'}
		]
	},
	{
		question: 'What is the formula for Pythagoras\'s theorem to calculate the longest side of a right-angled triangle?',
		answers: [
			{choice: 'a + b = c^2', correct: 'no'},
			{choice: 'a^2 + b^2 = c^2', correct: 'yes'},
			{choice: '(a+b)^2 = c^2', correct: 'no'},
			{choice: 'a^3 + b^3 = c^3', correct: 'no'}
		]
	},
	{
		question: 'How many millimetres are in a kilometre?',
		answers: [
			{choice: '10 thousand', correct: 'no'},
			{choice: '100 thousand', correct: 'no'},
			{choice: '1 million', correct: 'yes'},
			{choice: '10 million', correct: 'no'}
		]
	},
	{
		question: 'Which of the following is a prime number?',
		answers: [
			{choice: '57', correct: 'no'},
			{choice: '67', correct: 'yes'},
			{choice: '77', correct: 'no'},
			{choice: '87', correct: 'no'}
		]
	}
]

// Shuffles the questions
function shuffle(array) {
	for (let original = array.length - 1; original > 0; original--) {
		const replace = Math.floor(Math.random() * (original + 1));
		[array[original], array[replace]] = [array[replace], array[original]];
	}
};
shuffle(questions);

// Placeholders to be updated
let questionIndex = 0;
let currentQuestion = questions[questionIndex];
let userScore = 0;
let correctAnswers = []
let submittedAnswers = []

const radioButtons = document.getElementsByTagName('input')
const nextButton = document.getElementById("next");
const prevButton = document.getElementById("prev");

function showNextButton() {
	// Change button's visibility to displayed
	nextButton.hidden = false;
};

// Display current question on screen
function displayQuestion(){
	next.hidden = true;
	currentQuestion = questions[questionIndex];
	// Display current question in h1 tag
	document.getElementById("question").innerHTML = currentQuestion.question;
	console.log('You are at question index: ' + questionIndex);
	console.log('Your score is: ' + userScore)
	
	for (let index = 0; index < currentQuestion.answers.length; index++) {
		// Reset radio buttons from any previous input
		radioButtons[index].checked = false;
		// Display answers to current question in label tags
		document.getElementById(`ans${index + 1}`).innerHTML = currentQuestion.answers[index].choice;
		// Make clicking any radio button display the Next button
		radioButtons[index].addEventListener("click", showNextButton);
	}

	// Make clicking Next or Prev button call respective functions
	prevButton.addEventListener("click", goToPrev);
	nextButton.addEventListener("click", goToNext);

	// Hide prev button if we are on the very first question
	if (questionIndex == 0){
		prev.hidden = true;
	} else {
		prev.hidden = false;
	}
	
	// Have a submit button for final question
	if (questionIndex == 4){
		next.innerHTML = 'Submit &#9989;';
	}
}


// Move to next question
function goToNext() {
	console.log('Going to next question');

	// Loop through radio buttons
	for (let buttonIndex = 0; buttonIndex < radioButtons.length; buttonIndex++) {
		// Find radio index that is checked
		if (radioButtons[buttonIndex].checked == true) {
			// Extract answer from checked radio button
			const nearestLabel = radioButtons[buttonIndex].nextSibling;
			submittedAnswers.push(nearestLabel.nextSibling.innerHTML);
			console.log('You chose: ' + submittedAnswers[questionIndex]);
		}
		
		// Check if an answer in the array is correct
		if (currentQuestion.answers[buttonIndex].correct == 'yes'){
			// Add that answer to correctAnswers array
			correctAnswers.push(currentQuestion.answers[buttonIndex].choice)
		}
	}
	console.log('The correct answer is: ' + correctAnswers[questionIndex]);
	// If correct and chosen answers on current question match, increment score
	if (correctAnswers[questionIndex] == submittedAnswers[questionIndex]) {
		userScore++;
	}


	questionIndex++;
	if (questionIndex == 5){
		showResults();
	} else {
		displayQuestion();
	}
};

// Move to previous question
function goToPrev() {
	console.log('Going to previous question');
	// Decrease question index by 1
	questionIndex--;
	// If final index of answer arrays both match
	if (correctAnswers[questionIndex] == submittedAnswers[questionIndex]) {
		// Decrease user score by 1
		userScore--;
	}
	
	// Remove last index from both answer arrays
	correctAnswers.pop();
	submittedAnswers.pop();
	
	// Changing Submit button back to Next button in case going back from final question 
	if (questionIndex < 4) {
		next.removeEventListener("click", showResults);
		next.addEventListener("click", goToNext);
	}

	// FINAL: Call display question function
	displayQuestion();
}

// Move to post-quiz results screen
function showResults(){
	document.getElementById("quiz").style.display = "none";
	document.getElementById("results").style.display = "flex";
	document.getElementById("yourscore").innerHTML = `${userScore}`;
}

// Initialise quiz with first question
displayQuestion();