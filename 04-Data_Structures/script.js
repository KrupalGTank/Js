// "use strict";
// const arr = [1, 2, 3, 4, 5];
// console.log(arr);
// //destructuring array
// const [x, y, z] = arr;
// console.log(x, y, z);

// //let say i want to take only 2nd and 4th element from the array, we can do it using restructuring of array.
// const arr2 = ["hindi", "gujarati", "eglish", "french", "spanish"];
// const [, second, , forth] = arr2;
// console.log(second, forth);
// // console.log(second, forth);
// //swap 2 variables
// let [primary, secondary] = arr;
// // console.log(primary, secondary);
// // [secondary, primary] = arr;
// // console.log(primary, secondary);
// //or
// [secondary, primary] = [primary, secondary];
// console.log(primary, secondary);

const restaurant = {
  name: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Italy",
  categories: ["Italian", "Pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],

  order: function (starter, main) {
    return [this.starterMenu[starter], this.mainMenu[main]];
  },
  hours: {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0,
      close: 24,
    },
  },
  delivery: function ({
    time = "00:00",
    address = "default",
    food = "None",
    Quantity = 0,
  }) {
    // console.log(obj);
    // let { time, address, food, Quantity } = obj;
    console.log(time, address, food, Quantity);
  },

  orderPasta: function (ing1, ing2, ing3) {
    console.log(`pizza made from ${ing1}, ${ing2} and ${ing3}`);
  },
};
// let obj = {};
// restaurant.delivery(obj);
// destructuring is helpful when we return multiple things from function
// let [starter, main] = restaurant.order(1, 0);
// console.log(starter, main);

// let arr = [1, 2, [4, 6]];
// let [e1, , e2] = arr;
// console.log(e1, e2);
// let [e3, , [e4]] = arr;
// console.log(e3, e4);

let { name, hours, categories } = restaurant;
// console.log(categories);
//if we want to give our own name to variables destructed from object.
let { name: restaurant_name, hours: work_hours, categories: test } = restaurant;
// console.log(test);

//giving default values to variables while destructuring objects.
const { menu = ["default menu"], starterMenu: starter = [] } = restaurant;
// console.log(menu, starter);

let {
  fri: { open: o, close: c },
} = work_hours;
// console.log(o, c);
// restaurant.delivery({
//   food: "Pizza",
//   //   Quantity: 4,
//   Size: "Large",
//   Extra: "Cheez",
//   spicy: "Medium",
//   remark: "dont use oragano",
//   time: "10:30",
//   address: "sterling city",
// });

// let ingrediants = ["oragano", "catchup", "chilliflex"];
// // restaurant.orderPasta(...ingrediants);

// let obj = {
//   surname: "tank",
//   age: 20,
//   marks: [90, 99, 90],
// };

// let ob1 = obj;
// console.log(ob1);

// // ob1.surname = "TANK";
// // console.log(obj);

// ob1 = { ...obj };
// ob1.surname = "TANK";

// console.log(obj);
// console.log(ob1);

// ob1.marks[1] = 100;
// console.log(obj);

// ob1 = structuredClone(obj);
// ob1.marks[0] = 100;
// console.log(ob1);
// console.log(obj);

// let [e1, , e2, ...others] = [...restaurant.starterMenu, ...restaurant.mainMenu];
// console.log(e1, e2, others);

// let { sat, ...weekdays } = work_hours;
// console.log(sat, weekdays);

// let add = function (...args) {
//   let sum = 0;
//   for (let i = 0; i < args.length; i++) {
//     sum += args[i];
//   }
//   return sum;
// };

// console.log(add());
// console.log(add(1, 2, 3, 4, 5));

//short circuiting && and || operators.
// console.log("" || undefined || null || "hello" || false);
// console.log("" || undefined || null || NaN);

// console.log("a" && "b" && 10);
// console.log(null && NaN && "a" && "b" && 10);
// let marks = null;
// // console.log(marks);

// let num = marks ?? 10;
// console.log(num);
//null and undefined are nullish values. everything except that will not be nullish.
// ?? is nullish operator.

// let rest = {
//   name: "Lapinoz",
//   guests: 0,
//   owner: "Kgt",
// };
// rest.owner = rest.owner && "ANonymous";
// console.log(rest);

const game = {
  team1: "Bayern Munich",
  team2: "Borrussia Dortmund",
  players: [
    [
      "Neuer",
      "Pavard",
      "Martinez",
      "Alaba",
      "Davies",
      "Kimmich",
      "Goretzka",
      "Coman",
      "Muller",
      "Gnarby",
      "Lewandowski",
    ],
    [
      "Burki",
      "Schulz",
      "Hummels",
      "Akanji",
      "Hakimi",
      "Weigl",
      "Witsel",
      "Hazard",
      "Brandt",
      "Sancho",
      "Gotze",
    ],
  ],
  score: "4:0",
  scored: ["Lewandowski", "Gnarby", "Lewandowski", "Hummels"],
  date: "Nov 9th, 2037",
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};

// console.log(Object.entries(game));
// for (let [k, v] of Object.entries(game)) console.log(k, v);

// const { players: p } = game;
// const [player1, player2] = p;
// console.log(player1, player2);
//or
// const [player1, player2] = game.players;
// console.log(player1, player2);

// const [gk, ...otherplayers] = player1;
// const allplayers = [...player1, ...player2];
// const player1final = [...player1, "p1", "p2", "p3"];

// const {
//   odds: { team1, x: draw, team2 },
// } = game;

// console.log(team1, draw, team2);

// const printGoal = function (...players) {
//   console.log(`${players.length} goals were scored.`);
// };

// printGoal("p1", "p2", "p3", "p4");
// printGoal(...game.scored);

// team1 < team2 && console.log("team1 is more likely to win");
// team1 > team2 && console.log("team2 is more likely to win");

//for of loop
// const m = [...restaurant.starterMenu, ...restaurant.mainMenu];
// // console.log(m);
// for (x of m) {
//   console.log(x);
// }
// // console.log(...m.entries());
// for (let [index, x] of m.entries()) {
//   console.log(`at index ${index} : element ${x}`);
// }

//earlier we wrote objects like this :
// let x = [1, 2, 3, 4];
// let obj = {
//   surname: "tank",
//   x: x,
//   fun: function () {
//     //something
//   },
// };

//but then object literals syntax is introduced, after which we can write objects like this :
// let obj2 = {
//   surname: "tank",
//   x,
//   fun() {
//     //something
//   },
// };
// console.log(obj, obj2);

// for (const day of Object.keys(hours)) {
//   console.log(day);
// }

// console.log(Object.keys(restaurant));
// let { hours: h } = restaurant;
// for (const [key, { open, close }] of Object.entries(h)) {
//   console.log(`on ${key}, restaurant opens at ${open} and closes at ${close}.`);
// }

// for ([i, e] of game.scored.entries()) {
//   console.log(`Goal ${i + 1} : ${e}`);
// }

// let newob = {};
// let { scored: p } = game;
// for (let x of game.scored) {
//   let c = 0;
//   for (let a of p) {
//     if (a === x) c++;
//   }
//   newob[x] = c;
// }
// console.log(newob);

// let s1 = new Set("tank krupal ghanshyambhai");
// console.log(s1);

// let s2 = [...s1];
// console.log(s2);

// let m1 = new Map([
//   ["key", "value"],
//   [1, "kgt"],
//   [2, "gst"],
// ]);
// console.log(m1);

// for (let [k, v] of m1) {
//   console.log(k, v);
// }

// console.log(...m1.keys());
// console.log(...m1.values());
// console.log(...m1);

const gameEvents = new Map([
  [17, "⚽️ GOAL"],
  [36, "🔁 Substitution"],
  [47, "⚽️ GOAL"],
  [61, "🔁 Substitution"],
  [64, "🔶 Yellow card"],
  [69, "🔴 Red card"],
  [70, "🔁 Substitution"],
  [72, "🔁 Substitution"],
  [76, "⚽️ GOAL"],
  [80, "⚽️ GOAL"],
  [92, "🔶 Yellow card"],
]);

// let events = [...new Set(...gameEvents.values())];
// console.log(events);

// let events = [...new Set([...gameEvents.values()])];
// console.log(events);

// gameEvents.delete(64);

// let avg = [...gameEvents.keys()];
// console.log(avg);

// let sum = avg[avg.length - 1] / gameEvents.size;
// console.log(sum);

// for (let [min, eve] of gameEvents) {
//   if (min <= 45) {
//     console.log(`[first half] ${min} : ${eve}`);
//   } else {
//     console.log(`[second half] ${min} : ${eve}`);
//   }
// }

// let str = "Kgt",
//   str1 = "Happy diwali happyHappy";
// for (let ch of str) console.log(ch);

// console.log("kgt"[0]);
// console.log("kgtk".indexOf("k"));
// console.log("kgtk".lastIndexOf("k"));
// console.log(str1.lastIndexOf("happy"));

// let s = "jONaS";
// console.log(s[0].toUpperCase() + s.slice(1).toLocaleLowerCase());

// let n = "Krupal G TanK";
// console.log(n.replace("K", "A"));
// console.log(n.replaceAll("K", "A"));
// let d = "288,85&";
// let nd = d.replace("&", "$").replace(",", ".");
// console.log(nd);

// let str = "hello hi i am krupal hello i is in i hello i";
// console.log(str.replace(/hello/g, "Good Morning"));
// console.log(str.startsWith("Hello"));

// let n = prompt("enter name");
// console.log(n.split(" "));
// console.log(n.split(" ").join("@"));

// const capitalizeName = function (n) {
//   let arr = n.split(" ");
//   for (let i = 0; i < arr.length; i++) {
//     arr[i] = arr[i][0].toUpperCase() + arr[i].slice(1).toLowerCase();
//   }
//   return arr.join(" ");
// };

// console.log(capitalizeName("tank kRuPal GhanSHYambhai"));

// console.log("krupal".padStart(7, "."));
// function maskNumber(n) {
//   let s = n.slice(-4);
//   console.log(typeof s);

//   // s.padStart(n.length, "*");
//   s = s.padStart(n.length, "*");
//   return s;
// }
// console.log(maskNumber("9428747116"));
// console.log(maskNumber("123"));
// console.log("krupal".reverse()); -->not work

// document.body.append(document.createElement("textarea"));
// document.body.append(document.createElement("button"));
// const t = document.querySelector("textarea").value;

// document.querySelector("button").addEventListener("click", function () {
//   const t = document.querySelector("textarea").value;
//   const rows = t.split("\n");
//   console.log(rows);

//   for (let [i, r] of rows.entries()) {
//     let n = r.split("_");
//     let str =
//       n[0].toLowerCase() + n[1][0].toUpperCase() + n[1].slice(1).toLowerCase();
//     // console.log(str);
//     str = str.padEnd(15, " ");
//     str = str + "😊".repeat(i + 1);
//     console.log(str);
//   }
//   // console.log(t);
// });

const flights =
  "_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30";

const sentences = flights.split("+");
console.log(sentences);

for (let row of sentences) {
  let s = row.split(";");
  let first = s[0].split("_");
  first.reverse();
  first.pop();
  first.reverse();
  // console.log(first);

  let str =
    first.join(" ") +
    "from " +
    s[1].slice(0, 3).toUpperCase() +
    " to " +
    s[2].slice(0, 3).toUpperCase() +
    " (" +
    s[3].replace(":", "h") +
    ")";
  if (str.startsWith("Delayed")) {
    str = "😊" + str;
  }
  str = str.padStart(40, ".");
  console.log(str);
}
