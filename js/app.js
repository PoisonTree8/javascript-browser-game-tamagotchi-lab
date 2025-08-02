/*-------------------------------- Constants --------------------------------*/
const state = {
    boredom: 0,
    hunger: 0,
    sleepiness: 0,

}

/*---------------------------- Variables (state) ----------------------------*/
let timer;
 let gameOver;


/*------------------------ Cached Element References ------------------------*/
//status constants
const boredomStatEl = document.getElementById('boredom-stat');
const hungerStatEl = document.getElementById('hunger-stat');
const sleepinessStatEl = document.getElementById('sleepiness-stat');
//controller constants
const playBtnEl = document.getElementById('play');
const feedBtnEl = document.getElementById('feed');
const sleepBtnEl = document.getElementById('sleep');

const gameMessageEl = document.getElementById("message");
const resetBtnEl = document.getElementById("restart")
/*-------------------------------- Functions --------------------------------*/
function init() {
    console.log("init() confirmed");
    
    gameMessageEl.classList.add("hidden");
    resetBtnEl.classList.add("hidden");
        gameOver = false;
        state.boredom = 0;
        state.hunger = 0;
        state.sleepiness = 0;
    render();

     if (timer) clearInterval(timer);
     timer = setInterval(runGame, 2000);
}

function runGame() {
   updateStates();
   checkGameOver();
   render();
}

function render() {
boredomStatEl.textContent = state.boredom;
hungerStatEl.textContent = state.hunger;
sleepinessStatEl.textContent = state.sleepiness;
if (gameOver) {
    clearInterval(timer);
    gameMessageEl.classList.remove("hidden");
    resetBtnEl.classList.remove("hidden");
}


}

function updateStates() {
state.boredom += getRandomNum();
  state.hunger += getRandomNum();
  state.sleepiness += getRandomNum();
}

function getRandomNum() {
    return Math.floor(Math.random()* 4);
}

function checkGameOver() {
    if (state.boredom >= 10 || state.hunger >= 10 || state.sleepiness >= 10) {
        gameOver = true;
    }
}

function playClick(){
state.boredom = 0;
render();
}

function foodClick() {
    state.hunger = 0;
    render();
}

function sleepClick() {
    state.sleepiness = 0;
    render();
}
/*----------------------------- Event Listeners -----------------------------*/
playBtnEl.addEventListener("click", playClick);
feedBtnEl.addEventListener("click", foodClick);
sleepBtnEl.addEventListener("click", sleepClick);
resetBtnEl.addEventListener("click", init);
init();