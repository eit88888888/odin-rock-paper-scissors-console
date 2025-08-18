let humanScore = 0;
let computerScore = 0;

function getComputerChoise () {
    switch(Math.floor(Math.random() * 3)){
        case 0:
            return ("rock");
        case 1:
            return ("paper");
        case 2:
            return ("scissors");
    }

}

function getHumanChoise() {
    return (prompt("Enter Rock, Paper or Scissors").toLowerCase())
}

function playRound() {
    const humanChoise = getHumanChoise();
    const computerChoise = getComputerChoise();

    if (humanChoise == computerChoise) {
        console.log("Draw!");
    } else if (humanChoise == "rock" && computerChoise == "scissors" ||
               humanChoise == "paper" && computerChoise == "rock" ||
               humanChoise == "scissors" && computerChoise == "paper") 
    {
        console.log(humanChoise + " beats " + computerChoise + ". You win!");
        humanScore++;
    } else {
        console.log(computerChoise + " beats " + humanChoise + ". You lose!");
        computerScore++;
    }
        
}

function playGame() {
    for (let i = 0; i < 5; i++) {
    console.log(playRound());
    console.log(humanScore);
    console.log(computerScore);  
    }
    
}

playGame();
