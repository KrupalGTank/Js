"use strict";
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

let currentScore = 0;

rollbtn.addEventListener("click", function () {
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
    current0.textContent = currentScore;
  } else {
    //switch user
  }
});
