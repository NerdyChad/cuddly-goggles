document.getElementById("myButton").onclick = function() {
  startGame();
};

function startGame() {
  // Simple game: Guess a number between 1 and 5
  const answer = Math.floor(Math.random() * 5) + 1;
  const guess = prompt("Guess a number between 1 and 5:");
  if (parseInt(guess) === answer) {
    alert("You win! The number was " + answer);
  } else {
    alert("Try again! The number was " + answer);
  }
}