// All questions for Music quiz and their corresponding answers //
const questions = [
	{
		question: 'Which song has the most streams on Spotify with over 5 billion?',
		answers: [
			{choice: 'Shape of You by Ed Sheeran', correct: 'no'},
			{choice: 'As It Was by Harry Styles', correct: 'no'},
			{choice: 'Someone You Loved by Lewis Capaldi', correct: 'no'},
			{choice: 'Blinding Lights by The Weeknd', correct: 'yes'}
		]
	},
	{
		question: 'Which artist holds the most number-one singles on the official UK chart?',
		answers: [
			{choice: 'Madonna', correct: 'no'},
			{choice: 'Whitney Houston', correct: 'no'},
			{choice: 'Elvis Presley', correct: 'yes'},
			{choice: 'The Beatles', correct: 'no'}
		]
	},
	{
		question: 'Which member of the band Queen was born first?',
		answers: [
			{choice: 'Freddie Mercury', correct: 'yes'},
			{choice: 'Brian May', correct: 'no'},
			{choice: 'Roger Taylor', correct: 'no'},
			{choice: 'John Deacon', correct: 'no'}
		]
	},
	{
		question: 'Which artist headlined at the most recent Super Bowl half-time show in 2026?',
		answers: [
			{choice: 'Bad Bunny', correct: 'yes'},
			{choice: 'Taylor Swift', correct: 'no'},
			{choice: 'Sabrina Carpenter', correct: 'no'},
			{choice: 'Kendrick Lamar', correct: 'no'}
		]
	},
	{
		question: 'Which female R&B and pop artist has a hit associated with Christmas time every year?',
		answers: [
			{choice: 'Alicia Keys', correct: 'no'},
			{choice: 'Mariah Carey', correct: 'yes'},
			{choice: 'Mary J. Blige', correct: 'no'},
			{choice: 'Aaliyah', correct: 'no'}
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