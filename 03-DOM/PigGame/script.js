"use strict";
const player0 = document.querySelector(".player--0");
const player1 = document.querySelector(".player--1");

const score0el = document.querySelector("#score--0");
const score1el = document.getElementById("score--1");
const dice = document.querySelector(".dice");
const current0 = document.getElementById("current--0");
const current1 = document.getElementById("current--1");

const newbtn = document.querySelector(".btn--new");
const holdbtn = document.querySelector(".btn--hold");
const rollbtn = document.querySelector(".btn--roll");

score0el.textContent = 0;
score1el.textContent = 0;
dice.classList.add("hidden");

const scores = [0, 0];
let currentScore = 0;
let activePlayer = 0;
let play = true;

const switchPlayer = function () {
  currentScore = 0;
  document.getElementById(`current--${activePlayer}`).textContent = 0;

  activePlayer = 1 - activePlayer;

  player0.classList.toggle("player--active");
  player1.classList.toggle("player--active");
};

const resetGame = function () {
  play = true;
  scores[0] = 0;
  scores[1] = 0;
  currentScore = 0;
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove("player--winner");
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove("player--active");
  activePlayer = 0;
  player0.classList.add("player--active");

  score0el.textContent = 0;
  score1el.textContent = 0;
  current0.textContent = 0;
  current1.textContent = 0;
};

rollbtn.addEventListener("click", function () {
  if (play) {
    //generate random dice roll
    const d = Math.trunc(Math.random() * 6) + 1;

    //then display dice image accordingly
    dice.classList.remove("hidden");
    const sourceimg = "dice-" + String(d) + ".png";
    dice.src = sourceimg;

    //check if dice == 1, then switch to next player.
    if (d !== 1) {
      //add dice number to current score
      currentScore += d;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      //switch user
      switchPlayer();
    }
  }
});

holdbtn.addEventListener("click", function () {
  if (play) {
    scores[activePlayer] += currentScore;
    document.querySelector(`#score--${activePlayer}`).textContent =
      scores[activePlayer];

    if (scores[activePlayer] >= 10) {
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add("player--winner");
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove("player--active");
      play = false;
    } else {
      switchPlayer();
    }
  }
});

newbtn.addEventListener("click", resetGame);
