let humanScore = 0;
let computerScore = 0;

const message = document.querySelector("#message");
const humanScoreDisplay = document.querySelector("#humanScore")
const computerScoreDisplay = document.querySelector("#computerScore")
const buttons = document.querySelectorAll("button");

   buttons.forEach((button) => {
   button.addEventListener("click", () => 
     {
     playRound(button.id);
     });
   });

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


function playRound(humanChoise) {
    const computerChoise = getComputerChoise();

    if (humanChoise == computerChoise) {
        message.textContent = "Draw!";
    } else if (humanChoise == "rock" && computerChoise == "scissors" ||
               humanChoise == "paper" && computerChoise == "rock" ||
               humanChoise == "scissors" && computerChoise == "paper") 
    {
        message.textContent = humanChoise + " beats " + computerChoise + ". You win!";
        humanScore++;
    } else {
        message.textContent = computerChoise + " beats " + humanChoise + ". You lose!";
        computerScore++;
    }
    humanScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;
    if (humanScore == 5) {
        humanScore = 0;
        computerScore = 0;
        message.textContent = "You won a set!";
    } else if (computerScore == 5) {
        humanScore = 0;
        computerScore = 0;
        message.textContent = "You lose a set!"
    }
        
}




