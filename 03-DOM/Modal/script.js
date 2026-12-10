"use strict";
const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const close = document.querySelector(".close-modal");

const btns = document.querySelectorAll(".show-modal");

// console.log(btns[1]);
// print(btns);

const remove_hidden = function () {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
};

for (let i = 0; i < btns.length; i++) {
  //   console.log(btns[i].textContent);
  btns[i].addEventListener("click", remove_hidden);
}

close.addEventListener("click", add_hidden);

overlay.addEventListener("click", add_hidden);

function add_hidden() {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
}

document.addEventListener("keydown", function (event) {
  console.log("key pressed");
  if (event.key === "Escape" && !modal.classList.contains("hidden")) {
    console.log("key pressed to close modal.");
    add_hidden();
  }
});
