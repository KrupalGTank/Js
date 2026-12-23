const books = [
  {
    title: "Algorithms",
    author: ["Robert Sedgewick", "Kevin Wayne"],
    publisher: "Addison-Wesley Professional",
    publicationDate: "2011-03-24",
    edition: 4,
    keywords: [
      "computer science",
      "programming",
      "algorithms",
      "data structures",
      "java",
      "math",
      "software",
      "engineering",
    ],
    pages: 976,
    format: "hardcover",
    ISBN: "9780321573513",
    language: "English",
    programmingLanguage: "Java",
    onlineContent: true,
    thirdParty: {
      goodreads: {
        rating: 4.41,
        ratingsCount: 1733,
        reviewsCount: 63,
        fiveStarRatingCount: 976,
        oneStarRatingCount: 13,
      },
    },
    highlighted: true,
  },
  {
    title: "Structure and Interpretation of Computer Programs",
    author: [
      "Harold Abelson",
      "Gerald Jay Sussman",
      "Julie Sussman (Contributor)",
    ],
    publisher: "The MIT Press",
    publicationDate: "2022-04-12",
    edition: 2,
    keywords: [
      "computer science",
      "programming",
      "javascript",
      "software",
      "engineering",
    ],
    pages: 640,
    format: "paperback",
    ISBN: "9780262543231",
    language: "English",
    programmingLanguage: "JavaScript",
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 4.36,
        ratingsCount: 14,
        reviewsCount: 3,
        fiveStarRatingCount: 8,
        oneStarRatingCount: 0,
      },
    },
    highlighted: true,
  },
  {
    title: "Computer Systems: A Programmer's Perspective",
    author: ["Randal E. Bryant", "David Richard O'Hallaron"],
    publisher: "Prentice Hall",
    publicationDate: "2002-01-01",
    edition: 1,
    keywords: [
      "computer science",
      "computer systems",
      "programming",
      "software",
      "C",
      "engineering",
    ],
    pages: 978,
    format: "hardcover",
    ISBN: "9780130340740",
    language: "English",
    programmingLanguage: "C",
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 1010,
        reviewsCount: 57,
        fiveStarRatingCount: 638,
        oneStarRatingCount: 16,
      },
    },
    highlighted: true,
  },
  {
    title: "Operating System Concepts",
    author: ["Abraham Silberschatz", "Peter B. Galvin", "Greg Gagne"],
    publisher: "John Wiley & Sons",
    publicationDate: "2004-12-14",
    edition: 10,
    keywords: [
      "computer science",
      "operating systems",
      "programming",
      "software",
      "C",
      "Java",
      "engineering",
    ],
    pages: 921,
    format: "hardcover",
    ISBN: "9780471694663",
    language: "English",
    programmingLanguage: "C, Java",
    onlineContent: false,
    thirdParty: {
      goodreads: {
        rating: 3.9,
        ratingsCount: 2131,
        reviewsCount: 114,
        fiveStarRatingCount: 728,
        oneStarRatingCount: 65,
      },
    },
  },
  {
    title: "Engineering Mathematics",
    author: ["K.A. Stroud", "Dexter J. Booth"],
    publisher: "Palgrave",
    publicationDate: "2007-01-01",
    edition: 14,
    keywords: ["mathematics", "engineering"],
    pages: 1288,
    format: "paperback",
    ISBN: "9781403942463",
    language: "English",
    programmingLanguage: null,
    onlineContent: true,
    thirdParty: {
      goodreads: {
        rating: 4.35,
        ratingsCount: 370,
        reviewsCount: 18,
        fiveStarRatingCount: 211,
        oneStarRatingCount: 6,
      },
    },
    highlighted: true,
  },
  {
    title: "The Personal MBA: Master the Art of Business",
    author: "Josh Kaufman",
    publisher: "Portfolio",
    publicationDate: "2010-12-30",
    keywords: ["business"],
    pages: 416,
    format: "hardcover",
    ISBN: "9781591843528",
    language: "English",
    thirdParty: {
      goodreads: {
        rating: 4.11,
        ratingsCount: 40119,
        reviewsCount: 1351,
        fiveStarRatingCount: 18033,
        oneStarRatingCount: 1090,
      },
    },
  },
  {
    title: "Crafting Interpreters",
    author: "Robert Nystrom",
    publisher: "Genever Benning",
    publicationDate: "2021-07-28",
    keywords: [
      "computer science",
      "compilers",
      "engineering",
      "interpreters",
      "software",
      "engineering",
    ],
    pages: 865,
    format: "paperback",
    ISBN: "9780990582939",
    language: "English",
    thirdParty: {
      goodreads: {
        rating: 4.7,
        ratingsCount: 253,
        reviewsCount: 23,
        fiveStarRatingCount: 193,
        oneStarRatingCount: 0,
      },
    },
  },
  {
    title: "Deep Work: Rules for Focused Success in a Distracted World",
    author: "Cal Newport",
    publisher: "Grand Central Publishing",
    publicationDate: "2016-01-05",
    edition: 1,
    keywords: ["work", "focus", "personal development", "business"],
    pages: 296,
    format: "hardcover",
    ISBN: "9781455586691",
    language: "English",
    thirdParty: {
      goodreads: {
        rating: 4.19,
        ratingsCount: 144584,
        reviewsCount: 11598,
        fiveStarRatingCount: 63405,
        oneStarRatingCount: 1808,
      },
    },
    highlighted: true,
  },
];

let [firstbook, secondbook] = books;
// console.log(firstbook, secondbook);

// let [, , thirdbook] = books;
// console.log(thirdbook);

const ratings = [
  ["rating", 4.19],
  ["ratingsCount", 144584],
];
// let [[, rating], [, ratingCount]] = ratings;
// console.log(rating, ratingCount);

const ratingStars = [63405, 1808];
let [five, first, three = 0] = ratingStars;

// let [title, author, , , , , , , isbn] = firstbook;
// console.log(title, author, isbn);
// let { title, author, ISBN } = firstbook;
// console.log(title, author, ISBN);
// let { keywords: tags } = firstbook;
// console.log(tags);

// let [, , , , , , seven] = books;
// let { programmingLanguage: language = "UnKnown" } = seven;
// console.log(language);

// let bookTitle = "unknown";
// let bookAuthor = "unknown";

// ({
//   title: bookTitle,
//   author: [bookAuthor, secondAuthor],
// } = firstbook);
// console.log(bookTitle, bookAuthor, secondAuthor);

// let {
//   thirdParty: {
//     goodreads: { rating: bookratings },
//   },
// } = firstbook;
// console.log(bookratings);

// let printBookInfo = ({ title, author, year }) => {
//   console.log(`${title} by ${author}, ${year}`);
// };

// printBookInfo({
//   title: "Algorithms",
//   author: "Robert Sedgewick",
//   year: "2011",
// });

// let arr = [1, 2, 3];
// let newarr = arr + [4, 5, 6];
// // console.log(typeof newarr);
// let goodarray = [-2, -1, 0, ...arr, 4, 5, 6];
// // console.log(goodarray);

// let newMenu = [...restaurant.mainMenu, "paratha"];
// console.log(...newMenu);

// const str = "my new string";
// for (let c in str) {
//   console.log(str.charAt(c));
// }

// let bookAuthors = [...books[0].author, ...secondbook.author];
// console.log(bookAuthors);

// let spellword = function (n) {
//   console.log(...n);
// };
// spellword("javascript");

// let [mainword, ...rest] = books[0].keywords;
// console.log(mainword, rest);

// let { publisher: bookpublisher, ...restofbook } = books[1];
// console.log(bookpublisher, restofbook);

// let printbooks = function (title, ...authors) {
//   console.log(title, authors);
// };
// printbooks("Algorithms", "Robert Sedgewick", "Kevin Wayne");

let hasExamplesInJava = ({ programmingLanguage: l = "Nothing" }) => {
  return l === "Java" || "No Data Available";
};
// console.log(hasExamplesInJava(books[0]));
// console.log(hasExamplesInJava(books[1]));

// for (let i = 0; i < books.length; i++) {
//   books[i].onlineContent &&
//     console.log(`${books[i].title} provides online content`);
// }

// for (let i = 0; i < books.length; i++) {
//   books[i].onlineContent ??
//     console.log(`${books[i].title} provides No Data About It's online content`);
// }

// for (let i = 0; i < books.length; i++) {
//   books[i].edition ||= 1;
//   books[i].highlighted &&= !(books[i].thirdParty.goodreads.rating < 4.2);
// }
// let ps = 0;
// for (let x of books) {
//   ps += x.pages;
// }
// console.log(ps);

// let allAuthors = [];
// for (let a of books) {
//   if (typeof a.author === "string") {
//     allAuthors.push(a.author);
//   } else {
//     allAuthors = [...allAuthors, ...a.author];
//   }
// }
// // console.log(allAuthors);
// for (let [i, a] of allAuthors.entries()) {
//   console.log(`${i}. ${a}`);
// }

const bookData = [
  ["title", "Computer Networking: A Top-Down Approach"],
  ["author", ["James F. Kurose", "Keith W. Ross"]],
  ["publisher", "Addison Wesley"],
];
const pages = 880;
const newbook = {
  [bookData[0][0]]: bookData[0][1],
  [bookData[1][0]]: bookData[1][1],
  [bookData[2][0]]: bookData[2][1],
  pages,
};
// console.log(newbook);

// console.log(newbook.hours?.open?.time);
// console.log(restaurant.hours?.mon?.open);

// let days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
// for (let x of days) {
//   const open = restaurant.hours?.[x]?.open ?? "No";
//   console.log(`on ${x}, restaurant opens at ${open}.`);
// }

// function getFirstKeyword(obj) {
//   return obj.keywords?.[0];
// }

// console.log(getFirstKeyword(newbook));
