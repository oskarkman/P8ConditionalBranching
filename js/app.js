// Variables
const birthYear = 2000;
const currentYear = 2026;
let favoriteNumber = 21;

// Rules
const maxChildAge = 9;
const maxTeenagerAge = 19;

// Logic
const ageOfPerson = currentYear - birthYear;
console.log("Person Age: " + ageOfPerson);

let isChild = ageOfPerson <= maxChildAge && ageOfPerson >= 0;

let isTeenager = ageOfPerson > maxChildAge && ageOfPerson <= maxTeenagerAge;

let isAdult = ageOfPerson > maxTeenagerAge;

console.log("Is A Child: " + isChild);
console.log("Is A Teenager: " + isTeenager);
console.log("Is An Adult: " + isAdult);


//P8 start -  statements
if (isChild) {
  console.log("You are a child.");
} else if (isTeenager) {
  console.log("You are a teenager.");
} else {
  console.log("You are an adult.");
}

// Which is greater
if (favoriteNumber > ageOfPerson) {
  console.log("The greater number is: " + favoriteNumber);
} else {
  console.log("The greater number is: " + ageOfPerson);
}

// Odd or even
if (favoriteNumber % 2 === 0) {
  console.log("Your favorite number is an even number.");
} else {
  console.log("Your favorite number is an odd number.");
}


