const increaseBtn = document.getElementById("inc");
const resetBtn = document.getElementById("res");
const decreaseBtn = document.getElementById("dec");
const scoreboard = document.getElementById("scoreboard");
const minus2Btn = document.getElementById("minus2");
const plus2Btn = document.getElementById("plus2");

let score = 0;

increaseBtn.addEventListener("click", () => {
    score++;
    updateScoreboard();
});

resetBtn.addEventListener("click", () => {
    score = 0;
    updateScoreboard();
});

decreaseBtn.addEventListener("click", () => {
    score--;
    updateScoreboard();
});

minus2Btn.addEventListener("click", () => {
    score -= 2;
    updateScoreboard();
});

plus2Btn.addEventListener("click", () => {
    score += 2;
    updateScoreboard();
});

function updateScoreboard() {
    scoreboard.textContent = score;
}