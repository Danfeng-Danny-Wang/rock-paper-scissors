function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];

  return choices[Math.floor(Math.random() * choices.length)];
}

function getHumanChoice() {
  return prompt("Rock, Paper, or Scissors?");
}

function playGame(numOfRounds) {
  function playRound(humanChoice, computerChoice) {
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

  let humanScore = 0;
  let computerScore = 0;
  const rounds = new Array(numOfRounds);

  for (let i = 0; i < numOfRounds; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    console.log(`Round ${i + 1}:`);
    playRound(humanSelection, computerSelection);
  }

  console.log(`Your score: ${humanScore}`);
  console.log(`Computer's score: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("You won the game!");
  } else if (humanScore < computerScore) {
    console.log("Computer won the game!");
  } else {
    console.log("The game ended in a tie!");
  }
}

playGame(5);
