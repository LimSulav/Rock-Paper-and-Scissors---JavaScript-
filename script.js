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
        console.log(combinedChoice);
    
     switch(combinedChoice){
         case "rock-rock":
         case "paper-paper":
         case "scissors-scissors":
            return "draw";

         case "rock-scissors":
         case "paper-rock":
         case "scissors-paper":
            return "win";

         default:
            return "lose";
        
        }

}
 
function playGame(){
    let humanScore = 0;
    let computerScore = 0;

    // Round 1
    let matchResult = playRound(getHumanChoice().toLocaleLowerCase().trim(), getComputerChoice());
        if (matchResult === "win"){
            humanScore += 1;
        }else if(matchResult === "lose"){
            computerScore += 1;
        }   
    
    // Round 2
    matchResult = playRound(getHumanChoice().toLocaleLowerCase().trim(), getComputerChoice());
        if (matchResult === "win"){
            humanScore += 1;
        }else if(matchResult === "lose"){
            computerScore += 1;
        }  
    
    //Round 3
    matchResult = playRound(getHumanChoice().toLocaleLowerCase().trim(), getComputerChoice());
        if (matchResult === "win"){
            humanScore += 1;
        }else if(matchResult === "lose"){
            computerScore += 1;
        }  
    
    // Round 4
    matchResult = playRound(getHumanChoice().toLocaleLowerCase().trim(), getComputerChoice());
        if (matchResult === "win"){
            humanScore += 1;
        }else if(matchResult === "lose"){
            computerScore += 1;
        }  
    
    // Round 5
    matchResult = playRound(getHumanChoice().toLocaleLowerCase().trim(), getComputerChoice());
        if (matchResult === "win"){
            humanScore += 1;
        }else if(matchResult === "lose"){
            computerScore += 1;
        }  
    
    // Last
    if (humanScore > computerScore){
        console.log("You Won!");
    }else if (computerScore > humanScore){
        console.log("You Lost!")
    }else{
        console.log("It's a draw!")
    }
}



// let humanSelection = getHumanChoice().trim();
// let computerSelection = getComputerChoice().trim();


// console.log(playRound(humanSelection, computerSelection));
playGame();



