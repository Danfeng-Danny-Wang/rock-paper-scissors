const WINNING_SCORE = 5;

const selectionButtons = document.querySelectorAll(".button-container button");
const playerScoreDisplay = document.querySelector("#player-score");
const computerScoreDisplay = document.querySelector("#computer-score");

// Game State
let playerScore = 0;
let computerScore = 0;
let newGame = true;

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];

  return choices[Math.floor(Math.random() * choices.length)];
}

function startNewGame() {
  playerScore = 0;
  computerScore = 0;
  newGame = false;
  playerScoreDisplay.closest(".score-card").classList.remove("winner");
  computerScoreDisplay.closest(".score-card").classList.remove("winner");
}

function playRound(playerChoice, computerChoice) {
  console.log("Player: " + playerChoice);
  console.log("Computer: " + computerChoice);

  if (playerChoice === computerChoice) {
    console.log("Draw");
    return;
  }

  if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    playerScore++;
    console.log(`You win! ${playerChoice} beats ${computerChoice}`);
  } else {
    computerScore++;
    console.log(`You lose! ${computerChoice} beats ${playerChoice}`);
  }
}

function playGame(event) {
  if (newGame) startNewGame();

  const playerSelection = event.currentTarget.id;
  const computerSelection = getComputerChoice();

  playRound(playerSelection, computerSelection);

  playerScoreDisplay.textContent = playerScore;
  computerScoreDisplay.textContent = computerScore;

  if (playerScore === WINNING_SCORE) {
    console.log("You won the game!");
    playerScoreDisplay.closest(".score-card").classList.add("winner");
    newGame = true;
  } else if (computerScore === WINNING_SCORE) {
    console.log("Computer won the game!");
    computerScoreDisplay.closest(".score-card").classList.add("winner");
    newGame = true;
  }
}

selectionButtons.forEach((button) => {
  button.addEventListener("click", playGame);
});
