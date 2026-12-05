let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  const choices = ["Rock", "Paper", "Scissors"];

  return choices[Math.floor(Math.random() * 3)];
}

function getHumanChoice() {
  let choice = prompt("Rock, Paper, or Scissors?");

  return choice;
}

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();
  computerChoice = computerChoice.toLowerCase();

  console.log("Human: " + humanChoice);
  console.log("Computer: " + computerChoice);

  if (humanChoice === computerChoice) {
    console.log("Draw");
    return;
  }

  if (humanChoice === "rock") {
    if (computerChoice === "paper") {
      computerScore++;
      console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    } else {
      humanScore++;
      console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    }
  } else if (humanChoice === "paper") {
    if (computerChoice === "scissors") {
      computerScore++;
      console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    } else {
      humanScore++;
      console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    }
  } else if (humanChoice === "scissors") {
    if (computerChoice === "rock") {
      computerScore++;
      console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    } else {
      humanScore++;
      console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    }
  }
}

function playGame(numOfRounds) {
  const rounds = new Array(numOfRounds);

  for (const round of rounds) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
  }

  console.log(`Your score: ${humanScore}`);
  console.log(`Computer's score: ${computerScore}`);
}

playGame(5);
