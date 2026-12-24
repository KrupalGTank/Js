"use strict";

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: "Jonas Schmedtmann",
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: "Jessica Davis",
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: "Steven Thomas Williams",
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: "Sarah Smith",
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector(".welcome");
const labelDate = document.querySelector(".date");
const labelBalance = document.querySelector(".balance__value");
const labelSumIn = document.querySelector(".summary__value--in");
const labelSumOut = document.querySelector(".summary__value--out");
const labelSumInterest = document.querySelector(".summary__value--interest");
const labelTimer = document.querySelector(".timer");

const containerApp = document.querySelector(".app");
const containerMovements = document.querySelector(".movements");

const btnLogin = document.querySelector(".login__btn");
const btnTransfer = document.querySelector(".form__btn--transfer");
const btnLoan = document.querySelector(".form__btn--loan");
const btnClose = document.querySelector(".form__btn--close");
const btnSort = document.querySelector(".btn--sort");

const inputLoginUsername = document.querySelector(".login__input--user");
const inputLoginPin = document.querySelector(".login__input--pin");
const inputTransferTo = document.querySelector(".form__input--to");
const inputTransferAmount = document.querySelector(".form__input--amount");
const inputLoanAmount = document.querySelector(".form__input--loan-amount");
const inputCloseUsername = document.querySelector(".form__input--user");
const inputClosePin = document.querySelector(".form__input--pin");

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

// const currencies = new Map([
//   ["USD", "United States dollar"],
//   ["EUR", "Euro"],
//   ["GBP", "Pound sterling"],
// ]);

// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////

// console.log(typeof null);
// let arr = [1, 2, 3, 4];
// arr = [6, 7, arr.slice()];
// console.log(arr);
// arr.splice(1, 2);
// console.log(arr);

// console.log(arr.join(" - "));

//all below produces same results.
// console.log(...arr.slice(-1));
// console.log(arr.at(-1));
// console.log(arr[arr.length - 1]);

//-------------------------------------------------
//foreach method
// arr.forEach(function (el) {
//   console.log(el);
// });

// arr.forEach((el, i, a) => {
//   console.log(el, i, a);
// });

//====================================================
//for each method on maps and Sets

// let m1 = new Map([
//   ["kgt", "krupal ghanshyambhai tank"],
//   ["sgt", "shivam ghanshyambhai tank"],
//   ["agt", "adhya gopalbhai tank"],
// ]);

// m1.forEach((v, k, m) => {
//   console.log(v, k);
// });

// let s1 = new Set([...m1.keys()]);
// console.log(s1);
// s1.forEach((v, _, s) => {
//   console.log(v);
// });
// let s2 = new Set(["agt", "agt", "sgt"]);
// console.log(s2);

// let arr = [90, 80, 95, 65, 23, 41, 1, 0.1];
// let arr1 = arr.map(function (x) {
//   return x * 100;
// });
// let arr2 = arr.map((x) => {
//   return x * 2;
// });
// console.log(arr1);
// console.log(arr2);

//===================================================
//filter method
// let arr = [10, 50, 20, 60, 30, 10, 2, 3, 50, 20, 3, 22, 20];
// console.log(
//   arr.filter(function (el) {
//     return el >= 20;
//   }),
// );

//==============================================
//reduce method
// let total = arr.reduce(function (acc, curr, ind, a) {
//   console.log(`at index ${ind} accumalator is : ${acc}`);

//   return acc + curr;
// }, 0);
// console.log(total);

//=================================================
//challenge
let age = [5, 2, 4, 1, 15, 8, 3];
let avgage = age
  .map((el) => {
    if (el <= 2) return el * 2;
    return 16 + el * 4;
  })
  .filter((el) => {
    return el >= 18;
  })
  .reduce((acc, curr, i, arr) => {
    return acc + curr / arr.length;
  }, 0);
// console.log(avgage);

let humanage = age.map(function (el) {
  if (el <= 2) return 2 * el;
  return 16 + el * 4;
});
// console.log(humanage);

let above18dogs = humanage.filter((el) => {
  return el >= 18;
});
// console.log(above18dogs);

let avg = above18dogs.reduce(function (acc, curr, i) {
  if (i == above18dogs.length - 1) return (acc + curr) / above18dogs.length;
  return acc + curr;
});
// console.log(avg);

//===================================================
//chaining methods
let ans = account1.movements
  .filter((m) => m > 0)
  .map((m) => m * 1.1)
  .reduce((acc, curr) => acc + curr, 0);

// console.log(ans);

//==============================================
//find method
// let obj = accounts.find((obj) => {
//   return obj.owner === "Jessica Davis";
// });
// console.log(obj);

// for (let obj of accounts) {
//   if (obj.owner === "Jessica Davis") {
//     console.log(obj);
//     break;
//   }
// }

//===================================================
//project code

function displayMoves(m) {
  containerMovements.innerHTML = "";
  m.forEach(function (v, i) {
    let type = v > 0 ? "deposit" : "withdrawal";
    let html = `
    <div class="movements__row">
      <div class="movements__type movements__type--${type}">${i + 1} ${type}</div>
      <div class="movements__value">${v}</div>
    </div>
    `;

    containerMovements.insertAdjacentHTML("afterbegin", html);
  });
}

let user = "Tank Krupal Ghanshyambhai";
let getUserName = function (accounts) {
  accounts.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(" ")
      .map(function (name) {
        return name[0];
      })
      .join("");
  });
};

getUserName(accounts);
console.log(accounts);

const printbalance = function (acc) {
  acc.balance = acc.movements.reduce(function (accu, curr) {
    return accu + curr;
  }, 0);

  labelBalance.textContent = `${acc.balance} EUR`;
};

//maximum value
// let max = account1.movements.reduce(function (acc, curr) {
//   if (acc > curr) return acc;
//   return curr;
// }, account1.movements[0]);
// console.log(max);

const displaySummary = function (acc) {
  let inflows = acc.movements
    .filter((el) => el > 0)
    .reduce((acc, el) => acc + el, 0);
  labelSumIn.textContent = inflows;

  let outflows = acc.movements
    .filter((el) => {
      return el < 0;
    })
    .reduce((accu, curr) => {
      return accu + curr;
    }, 0);
  labelSumOut.textContent = outflows;

  let interest = acc.movements
    .filter(function (el) {
      return el > 0;
    })
    .reduce(function (accu, curr) {
      if (curr * (acc.interestRate / 100) < 1) return accu;
      return accu + curr * (acc.interestRate / 100);
    }, 0);
  labelSumInterest.textContent = interest;
};

//login event listener
let currentAccount;
btnLogin.addEventListener("click", function (e) {
  e.preventDefault();
  currentAccount = accounts.find((ob) => {
    return ob.username === inputLoginUsername.value;
  });
  if (currentAccount?.pin === Number(inputLoginPin.value)) {
    console.log(currentAccount);
    //display ui and message
    labelWelcome.textContent = "welcome";
    containerApp.style.opacity = 100;

    updateUi(currentAccount);

    //clear input fields
    inputLoginUsername.value = "";
    inputLoginPin.value = "";
  }
});

function updateUi(currentAccount) {
  //display movements
  displayMoves(currentAccount.movements);

  //display balance
  printbalance(currentAccount);

  //display summary
  displaySummary(currentAccount);
}

btnTransfer.addEventListener("click", function (e) {
  e.preventDefault();
  let amount = Number(inputTransferAmount.value);
  let receiver = accounts.find((acc) => acc.username === inputTransferTo.value);
  if (
    receiver &&
    amount > 0 &&
    currentAccount.balance >= amount &&
    receiver.username !== currentAccount.username
  ) {
    receiver.movements.push(amount);
    currentAccount.movements.push(-1 * amount);
    console.log("valid");
    updateUi(currentAccount);

    inputTransferAmount.value = "";
    inputTransferTo.value = "";
  }
});

//close account feature
btnClose.addEventListener("click", function (e) {
  e.preventDefault();
  let user = inputCloseUsername.value;
  let n = Number(inputClosePin.value);
  if (currentAccount.username === user && currentAccount.pin === n) {
    let i = accounts.findIndex(function (el) {
      return el.username === user;
    });
    // accounts = [...accounts.slice(0, i), ...accounts.slice(i + 1)];
    accounts.splice(i, 1);
    containerApp.style.opacity = 0;
    currentAccount = null;
    console.log(accounts);
  }
  inputCloseUsername.value = inputClosePin.value = "";
});
