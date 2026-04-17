console.log("Hello world")

const btn = document.querySelector("#btns");
let rock = document.querySelector("#btnRock");
let paper = document.querySelector("#btnPaper");
let scissors = document.querySelector("#btnScissors");
const roundOutcome = document.querySelector("#roundOutcome");
const gameOver = document.querySelector("#gameOver")

const scoreBoard = document.createElement("div");
const humanWins = document.createElement("p");
const computerWins = document.createElement("p");

const tiedGame = document.createElement("p")









var noScore = 0
var humanScore = 0;
var computerScore = 0;

function getComputerChoice(){

   if (rndmNum = Math.floor(Math.random() * 3) + 1){
        if (rndmNum === 1){
        str = "Rock";
        return str;
     }
        else if(rndmNum === 2){
        str = "Paper";
        return str;
    }
        else{
        str = "Scissors";
        return str;
    }
       
}  }


rock.addEventListener('click', () => {
         playRound("Rock", getComputerChoice())
         
     });
    

paper.addEventListener('click', () => {
         playRound("Paper", getComputerChoice())
         
     });

scissors.addEventListener('click', () => {
         playRound("Scissors", getComputerChoice())
         
     });


function playRound(humanSelection, computerSelection){
    
    if(humanSelection === computerSelection)
    {
        tiedGame.textContent = "Tied Game: " + ++noScore;
       roundOutcome.textContent = "Its a tie..." + humanSelection + " doesn't hurt " + computerSelection;
    }
    else if
        (
        humanSelection === "Rock" && computerSelection === "Scissors" ||
        humanSelection === "Scissors" && computerSelection === "Paper" ||
        humanSelection === "Paper" && computerSelection === "Rock"
        ){
            humanScore++;
            humanWins.textContent = "Human Score: " + humanScore;
            roundOutcome.textContent = "You win this round! " + humanSelection + " beats " + computerSelection;
        }
    else{
        computerScore++;
        computerWins.textContent = "Computer Score: " + computerScore;
        roundOutcome.textContent = "You lose this round! " + computerSelection + " beats " + humanSelection
    }
        if(computerScore === 5){
            gameOver.textContent = "You lost... " + "Try again!"
            setTimeout(function() {location.reload();}, 3000);
            
        }
        else if(humanScore === 5){
            gameOver.textContent = "Congatulations! " + "You finally won!"
            setTimeout(function() {location.reload();}, 3000);
            
        }
        else if(noScore === 5){
            gameOver.textContent = "Its a draw." + " You'll win one day!"
            setTimeout(function() {location.reload();}, 3000);
            
        }
        

}


  

document.body.appendChild(gameOver);
document.body.appendChild(roundOutcome);
document.body.appendChild(scoreBoard);
scoreBoard.appendChild(humanWins);
scoreBoard.appendChild(computerWins);
scoreBoard.appendChild(tiedGame);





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
