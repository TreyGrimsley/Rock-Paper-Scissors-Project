console.log("Hello world")

const btn = document.querySelector("#btns");
let rock = document.querySelector("#btnRock");
let paper = document.querySelector("#btnPaper");
let scissors = document.querySelector("#btnScissors");
const gameOutcome = document.querySelector("#gameOutcome");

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
       gameOutcome.textContent = "Its a tie..." + humanSelection + " doesn't hurt " + computerSelection;
    }
    else if
        (
        humanSelection === "Rock" && computerSelection === "Scissors" ||
        humanSelection === "Scissors" && computerSelection === "Paper" ||
        humanSelection === "Paper" && computerSelection === "Rock"
        ){
            humanScore++;
            humanWins.textContent = "Human Score: " + humanScore;
            gameOutcome.textContent = "You win! " + humanSelection + " beats " + computerSelection;
        }
    else{
        
        computerScore++;
        computerWins.textContent = "Computer Score: " + computerScore;
        gameOutcome.textContent = "You lose! " + computerSelection + " beats " + humanSelection
    }

}


  


document.body.appendChild(gameOutcome);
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
