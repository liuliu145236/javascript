const readline = require("readline");

const rl = readline.createInterface({input: process.stdin, output: process.stdout});

function askAge() {
  rl
.question("How old are you? ", (answer) => {
    const age = Number(answer);

    if (
      answer
.trim() === "" ||!Number.isFinite(age) ||!Number.isInteger(age) ||age < 0) {
      console
.log("You have entered a non-numeric or invalid age. Please try again.");askAge(); } else if (age >= 13) {
      console
.log("You can enter the movie night.");
      rl
.close();
    } else {
      console
.log("Sorry, you cannot enter yet.");
      rl
.close();
    }
  });
}

askAge();