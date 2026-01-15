function getComputerChoice(){
    let random = Math.floor(Math.random() * 3);
    if (random === 0){
        return "rock";
    } else if(random === 1){
        return "paper";
    } else{
        return "scissors";
    }
}

function getHumanChoice(){
    let choice = prompt("Rock, Paper or Scissors?");
    return choice;
}

function playRound(humanChoice, computerChoice){
    let finalHumanChoice = humanChoice.toLowerCase();
    let finalComputerChoice = computerChoice.toLowerCase();
    let combinedChoice = finalHumanChoice + "-" + finalComputerChoice;
    
    switch(combinedChoice){
        case "rock-rock":
        case "paper-paper":
        case "scissors-scissors":
            console.log("It's a draw!");
            break;

        case "rock-scissors":
        case "paper-rock":
        case "scissors-paper":
            console.log("You Win!");
            break;
        
        default:
            console.log("You Lose!")
        
    }
    console.log(combinedChoice);
}

const humanSelection = getHumanChoice().trim();
const computerSelection = getComputerChoice().trim();


playRound(humanSelection, computerSelection);




// let humanScore = 0;
// let ComputerScore = 0;



