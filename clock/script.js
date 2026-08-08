function showTime() {
  // Current date aur time liya
  let date = new Date();

  // Current hour nikala
  let hours = date.getHours();

  // Current minutes nikale
  let minutes = date.getMinutes();

  // Current seconds nikale
  let seconds = date.getSeconds();

  // Screen par time show kiya
  document.getElementById("time").innerText =
    hours + ":" + minutes + ":" + seconds;
}

// Function ko turant run kiya
showTime();

// Har 1 second ke baad function dobara chalega
setInterval(showTime, 1000);
