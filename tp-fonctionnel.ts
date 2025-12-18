// Partie 1 
let counter = 0;

function add(a: number, b: number): number {
  return a + b;
}

function increment(): number {
  counter++;
  return counter;
}

//Partie 2

const student = { name: "Léo", grade: 14 };

function updateGrade(
  student: { name: string; grade: number },
  newGrade: number
) {
  return { ...student, grade: newGrade };
}

//Partie 3

function applyNTimes(
  f: (x: number) => number,
  n: number,
  x: number
): number {
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

// Partie 4

const numbers = [1, 2, 3, 4, 5, 6];

//4.1
const exercise41 = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 2)
  .reduce((sum, n) => sum + n, 0);

//4.2
function sum(arr: number[]): number {
  return arr.reduce((acc, n) => acc + n, 0);
}

function average(arr: number[]): number {
  return sum(arr) / arr.length;
}

function product(arr: number[]): number {
  return arr.reduce((acc, n) => acc * n, 1);
}

// Partie 5

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

//5.1
const firstAdult = users.find(u => u.age >= 18);

//5.2
const hasMinor = users.some(u => u.age < 18);
const allAbove10 = users.every(u => u.age > 10);

//5.3
const names = users.map(u => u.name);
const hasAlice = names.includes("Alice");
const hasEve = names.includes("Eve");

//5.4
const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const hobbies = usersWithHobbies.flatMap(u => u.hobbies);

//5.5
const sortedUsers = [...users].sort((a, b) => a.age - b.age);
const twoYoungest = sortedUsers.slice(0, 2);

// Partie bonus

type User = { name: string; age: number; country: string };

const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

const frenchAdults = data
  .filter(u => u.age >= 18 && u.country === "France")
  .sort((a, b) => b.age - a.age);

const frenchAdultNames = frenchAdults.map(u => u.name);

const averageFrenchAdultAge =
  frenchAdults.reduce((sum, u) => sum + u.age, 0) /
  frenchAdults.length;
