let clock = document.querySelector("h2");
let span = document.querySelector("span");
setInterval(() => {
  let currTime = new Date();

  let hr = currTime.getHours();
  let min = currTime.getMinutes();
  let sec = currTime.getSeconds();

  hr = hr < 10 ? `0${hr}` : `${hr}`;
  min = min < 10 ? `0${min}` : `${min}`;
  sec = sec < 10 ? `0${sec}` : `${sec}`;

  span.innerHTML = hr < 13 ? "AM" : "PM";

  let newTime = `${hr}:${min}:${sec}  `;

  clock.innerHTML = newTime;
}, 1000);
