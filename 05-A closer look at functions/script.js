"use strict";
// console.log(typeof NaN);
// console.log(typeof null);
// console.log(typeof undefined);
// console.log(null == undefined);
// console.log(null === undefined);

// const flight = "1234Ab";
// const obj = {
//   first: "krupal",
//   passport: 20202255,
// };

// const fun = function (flight, obj) {
//   flight = 1;
//   obj.first += "Krupal";
// };

// fun(flight, obj);
// console.log(flight, obj);
// console.log(typeof fun);

// const oneword = function (str) {
//   str = str.replace(/ /g, "").toLowerCase();
//   return str;
// };
// function upperfirstwords(str) {
//   let [first, ...others] = str.split(" ");
//   return [first.toUpperCase(), ...others].join(" ");
// }

// // document.querySelector(".buy").addEventListener("click");

// const transform = function (str, fn) {
//   console.log(fn.name);

//   return fn(str);
// };

// console.log(transform("krupal ghanshyambhai tank", upperfirstwords));
// console.log(transform("tabk krupal ghanshyambhai", oneword));

//----------------------------------
//functions returning function
// let greet = function (g) {
//   return function (name) {
//     console.log(`${g} ${name}`);
//   };
// };
// let fun = greet("Jay shree krishna");
// fun("Kgt");
// greet("hello")("krupal");

// let arrowgreet = (g) => {
//   return (name) => {
//     console.log(`${g} ${name}`);
//   };
// };

// arrowgreet("hello")("kgt");

// let arrowgreet = (g) => (n) => console.log(`${g} ${n}`);
// arrowgreet("JSK")("KGT");

const flight1 = {
  fname: "A23",

  book(n) {
    console.log(`${n}'s flight is ${this.fname}`);
    console.log(this);
  },
  greet(n, g) {
    console.log(`${g} ${n}`);
  },
};

const flight2 = {
  fname: "A32",
};

let fname = "hello";

flight2.book = flight1.book;
// flight2.book("gst");

// flight1.book("kgt");

let book = flight1.book;
// book("kgt");
// book.call(flight1, "kgt");

// let flight1book = book.bind(flight1);
// flight1book("dncndjn");

// let greet = flight1.greet;
// let flight1greet = greet.bind(flight1, "kgt");
// flight1greet("good morning");

// flight1.planes = 17;
// flight1.buyplanes = function () {
//   // console.log(this.planes);
//   this.planes++;
//   console.log(this.planes);
// };

// let b1 = flight1.buyplanes;
// let buyflight1 = b1.bind(flight1);

// // document.querySelector(".buy").addEventListener("click", flight1.buyplanes);
// document
//   .querySelector(".buy")
//   .addEventListener("click", flight1.buyplanes.bind(flight1));

//----------------------------------------------
//challenge
// const poll = {
//   q: "favourite programming language : ",
//   o: ["0: Js", "1: Python", "2: Rust", "3: C++"],
//   answer: [0, 0, 0, 0],
//   registerAnswer() {
//     const ans = Number(prompt(`${this.q} : ${this.o.join("\n")}`));
//     this.answer[ans]++;

//     console.log(this.answer);
//   },
//   displayarray() {
//     console.log(this.answer);
//   },
// };

// document
//   .querySelector(".poll")
//   .addEventListener("click", poll.registerAnswer.bind(poll));

// poll.displayarray.call({ answer: [1, 2, 3, 4, 5] });

//-------------------------------------------------------------------
//immediately invoked function expressions.
// (function () {
//   console.log("invoked on the fly");
// })();

// (() => {
//   console.log("immediately invoked arrow function");
// })();

//---------------------------------------------------
//closures
// let fun1 = function () {
//   let p = 0;
//   return function () {
//     p++;
//     console.log(p);
//     // c++;
//     // console.log(c);
//   };
//   //   var c = 0;
// };

// let fun2 = fun1();
// fun2();
// fun2();

// let f1;
// let f2 = function () {
//   let a = 10;
//   f1 = function () {
//     console.log(a + 10);
//   };
// };
// f2();
// f1();
// console.dir(f1);

// let f3 = function () {
//   let b = 20;
//   f1 = function () {
//     console.log(typeof (b + 10));
//   };
// };

// f3();
// f1();
// console.dir(f1);

// const b1 = function (n1, n2) {
//   const n3 = 4;
//   setTimeout(function () {
//     console.log(`${n1} ${n2} ${n3}`);
//   }, n2 * 1000);
//   console.log("line after set timeout");
// };
// let n3 = 8;
// b1(1, 2);

// document.body.addEventListener("click", function () {
//   let header = document.querySelector("h1");
//   let c = header.style.color;
//   header.style.color = c == "red" ? "blue" : "red";
// });

(function () {
  let h = document.querySelector("h1");
  document.body.addEventListener("click", function () {
    h.style.color = h.style.color === "blue" ? "red" : "blue";
  });
})();
