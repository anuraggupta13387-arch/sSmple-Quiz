let count = 0;
let countDisplay = document.getElementById("count");
let increaseBtn = document.getElementById("increase");
let decreaseBtn = document.getElementById("decrease");
let resetBtn = document.getElementById("reset");

// Increase button par click event lagaya
increaseBtn.addEventListener("click", function () {
  count++;
  countDisplay.innerText = count;
});

// Decrease button par click event lagaya
decreaseBtn.addEventListener("click", function () {
  count--;
  countDisplay.innerText = count;
});

// Reset button par click event lagaya
resetBtn.addEventListener("click", function () {
  count = 0;
  countDisplay.innerText = count;
});
