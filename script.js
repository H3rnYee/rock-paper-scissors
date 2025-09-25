let humanScore = 0
let computerScore = 0

function getComputerChoice(){
    let computerChoice = ""
    randomInteger = Math.floor(Math.random() * 3);
    if (randomInteger == 0){
        computerChoice = "rock";
    }
    else if (randomInteger == 1){
        computerChoice = "paper";
    }
    else{
        computerChoice = "scissors"
    }
    return computerChoice;
}

function getHumanChoice(){
    choice = prompt("Enter rock/paper/scissors");
    return choice
}

function playRound(humanChoice,computerChoice){
    humanScore = 0;
    computerScore = 0;
    if ((computerChoice == "rock" && humanChoice == "paper") ||(computerChoice == "scissors" && humanChoice == "rock")||(computerChoice == "paper" && humanChoice == "scissors")){
        humanScore = 1;
        console.log("You Win!");
    }
    else if ((humanChoice == "rock" && computerChoice == "paper") ||(humanChoice == "scissors" && computerChoice == "rock")||(humanChoice == "paper" && computerChoice == "scissors")){
        computerScore = 1;
        console.log("You Lose!");
    } 
    else{
        console.log("It's a Tie!");
        humanScore = 0;
        computerScore = 0;
    }
    return [humanScore,computerScore];
}

function playGame(){
    let i = 5;
    let totalComputerScore = 0;
    let totalHumanScore = 0;
    while (i != 0){
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        const [humanScore,computerScore] = playRound(humanChoice,computerChoice);
        totalHumanScore += humanScore;
        totalComputerScore += computerScore;
        i -= 1
    }
    return [totalHumanScore,totalComputerScore];
}

const [totalHumanScore, totalComputerScore] = playGame();
console.log("Your score",totalHumanScore, "Computer Score", totalComputerScore)



