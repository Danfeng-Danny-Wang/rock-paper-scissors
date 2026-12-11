const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissors = document.querySelector("#scissors");
const playerScoreDisplay = document.querySelector("#player-score");
const computerScoreDisplay = document.querySelector("#computer-score");

let humanScore = 0;
let computerScore = 0;
let newGame = true;

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];

  return choices[Math.floor(Math.random() * choices.length)];
}

function playRound(humanChoice, computerChoice) {
  if (newGame) startNewGame();

  humanChoice = humanChoice.toLowerCase();

  console.log("Human: " + humanChoice);
  console.log("Computer: " + computerChoice);

  if (humanChoice === computerChoice) {
    console.log("Draw");
    return;
  }

  if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
  } else {
    computerScore++;
    console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
  }
}

function playGame(event) {
  const humanSelection = event.target.textContent;
  const computerSelection = getComputerChoice();

  playRound(humanSelection, computerSelection);

  playerScoreDisplay.textContent = humanScore;
  computerScoreDisplay.textContent = computerScore;

  if (humanScore === 5) {
    console.log("You won the game!");
    playerScoreDisplay.closest(".score-card").classList.toggle("winner");
    newGame = true;
  } else if (computerScore === 5) {
    console.log("Computer won the game!");
    computerScoreDisplay.closest(".score-card").classList.toggle("winner");
    newGame = true;
  }
}

function startNewGame() {
  humanScore = 0;
  computerScore = 0;
  newGame = false;
  playerScoreDisplay.closest(".score-card").classList.remove("winner");
  computerScoreDisplay.closest(".score-card").classList.remove("winner");
}

rock.addEventListener("click", playGame);
paper.addEventListener("click", playGame);
scissors.addEventListener("click", playGame);
