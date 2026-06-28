// =========================
// VARIABLES
// =========================

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restart");
const newGameBtn = document.getElementById("newGame");

const pvpBtn = document.getElementById("pvpBtn");
const aiBtn = document.getElementById("aiBtn");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");

let board = ["","","","","","","","",""];

let currentPlayer = "X";

let gameActive = false;

let gameMode = "";

let xScore = 0;
let oScore = 0;

const winningConditions = [

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];

// =========================
// GAME MODE
// =========================

pvpBtn.onclick = ()=>{

gameMode="PVP";

startGame();

}

aiBtn.onclick = ()=>{

gameMode="AI";

startGame();

}

// =========================

function startGame(){

board=["","","","","","","","",""];

currentPlayer="X";

gameActive=true;

statusText.innerHTML="Player X Turn";

cells.forEach(cell=>{

cell.innerHTML="";
cell.classList.remove("win");

});

}

// =========================

cells.forEach(cell=>{

cell.addEventListener("click",cellClicked);

});

// =========================

function cellClicked(){

const index=this.dataset.index;

if(board[index]!="" || !gameActive)
return;

board[index]=currentPlayer;

this.innerHTML=currentPlayer;

checkWinner();

if(gameMode==="AI" && currentPlayer==="O" && gameActive){

setTimeout(computerMove,500);

}

}

// =========================

function changePlayer(){

currentPlayer=currentPlayer==="X"?"O":"X";

statusText.innerHTML="Player "+currentPlayer+" Turn";

}

// =========================

function checkWinner(){

let won=false;

for(let condition of winningConditions){

const a=condition[0];
const b=condition[1];
const c=condition[2];

if(board[a]=="" || board[b]=="" || board[c]=="")
continue;

if(board[a]==board[b] && board[b]==board[c]){

won=true;

cells[a].classList.add("win");
cells[b].classList.add("win");
cells[c].classList.add("win");

break;

}

}

if(won){

statusText.innerHTML=currentPlayer+" Wins!";

gameActive=false;

if(currentPlayer==="X"){

xScore++;

scoreX.innerHTML=xScore;

}

else{

oScore++;

scoreO.innerHTML=oScore;

}

return;

}

if(!board.includes("")){

statusText.innerHTML="It's a Draw!";

gameActive=false;

return;

}

changePlayer();

}

// =========================
// EASY AI
// =========================

function computerMove(){

let empty=[];

board.forEach((cell,index)=>{

if(cell===""){

empty.push(index);

}

});

if(empty.length===0) return;

let randomIndex=empty[Math.floor(Math.random()*empty.length)];

board[randomIndex]="O";

cells[randomIndex].innerHTML="O";

checkWinner();

}

// =========================
// RESTART
// =========================

restartBtn.onclick=()=>{

startGame();

}

// =========================
// NEW GAME
// =========================

newGameBtn.onclick=()=>{

xScore=0;
oScore=0;

scoreX.innerHTML=0;
scoreO.innerHTML=0;

startGame();

}