console.log("Hello world")

const btn = document.querySelector("#btns");
let rock = document.querySelector("#btnRock");
let paper = document.querySelector("#btnPaper");
let scissors = document.querySelector("#btnScissors");
rock = rock.addEventListener("click", playRound);
paper = paper.addEventListener("click", playRound);
scissors = scissors.addEventListener("click", playRound);








let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){

   if (rndmNum = Math.floor(Math.random() * 3) + 1){
        if (rndmNum === 1){
        str = "rock";
        return str;
     }
        else if(rndmNum === 2){
        str = "paper";
        return str;
    }
        else{
        str = "scissors";
        return str;
    }
       
}  }

function getHumanChoice(){
  
   
   
   
   
   
   
   let answer = prompt("Rock...Paper...Scissors...Shoot!"," ");
   answer = answer.toLowerCase(); 
   return answer;
}

function playRound(humanSelection, computerSelection){
    var humanSelection = getHumanChoice();
    var computerSelection = getComputerChoice();
    if(humanSelection === computerSelection){
        
        console.log("Its a tie. Nobody wins!")
        
    }
    else if
        (
        humanSelection === "rock" && computerSelection === "scissors" ||
        humanSelection === "scissors" && computerSelection === "paper" ||
        humanSelection === "paper" && computerSelection === "rock"
        ){
            humanScore++;
            console.log("You win! " + humanSelection + " beats " + computerSelection);
        }
    else{
        computerScore++;
        console.log("You lose! " + computerSelection + " beats " + humanSelection)
    }

}









/*
function playGame(){
    
    for(let i = 1; i <= 5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    if(humanScore > computerScore){
        console.log("Congrats! You won!")
    }
    else{
        console.log("Oh no you lost.....")
    }
}
*/
