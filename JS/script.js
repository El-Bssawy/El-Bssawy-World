let allLinks = document.querySelectorAll(".header ul a:not(.other)");
let mega = document.querySelector(".mega-menu");
let other = document.querySelector(".header .other");
let i = document.querySelector(".scroll-to-top i");
const heading = document.querySelector(".landing .text h1");
const array = Array.from(heading.innerHTML);
heading.textContent = "";
const team = document.querySelector(".team");
const section = document.querySelector(".our-skills");
const progressSpans = document.querySelectorAll(".the-progress span");
let time = document.querySelector(".date");
const stats = document.querySelector(".stats");
const numbers = document.querySelectorAll(".stats .number");
let started = false;

// The End Of The Year Date To Countdown To
// 1000 Milliseconds = 1 Second

let countDownDate = new Date(
  new Date(`Dec 31, ${new Date().getFullYear()} 23:59:59`),
).getTime();

let counter = setInterval(() => {
  // Get Date Now
  let dateNow = new Date().getTime();
  // Find The Date Difference Between Now And Countdown Date

  let dateDiff = countDownDate - dateNow;

  // Get Time Units
  let days = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
  let hours = Math.floor((dateDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((dateDiff % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((dateDiff % (1000 * 60)) / 1000);

  document.querySelector(".days").innerHTML = days;
  document.querySelector(".hours").innerHTML = hours;
  document.querySelector(".minutes").innerHTML =
    minutes < 10 ? `0${minutes}` : minutes;
  document.querySelector(".seconds").innerHTML =
    seconds < 10 ? `0${seconds}` : seconds;
}, 1000);

function scrollToSomeWhere(element) {
  element.forEach((ele) => {
    ele.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelector(e.target.dataset.section).scrollIntoView({
        behavior: "smooth",
      });
    });
  });
}
scrollToSomeWhere(allLinks);

setTimeout(() => {
  array.forEach((letter, index) => {
    setTimeout(() => {
      heading.textContent += letter;
    }, 100 * index);
  });
}, 1000);

// Open Nav
other.addEventListener("click", (e) => {
  e.stopPropagation();
  mega.classList.toggle("open");
});

// Close Nav
document.addEventListener("click", () => {
  mega.classList.remove("open");
});

// Set Animation Width
window.onscroll = function () {
  if (window.scrollY >= section.offsetTop - 250) {
    progressSpans.forEach((span) => (span.style.width = span.dataset.progress));
  }

  if (window.scrollY >= stats.offsetTop) {
    if (!started) {
      numbers.forEach((num) => startCount(num));
    }
    started = true;
  }

  if (window.scrollY >= team.offsetTop - 100) {
    document.querySelectorAll(".team .box").forEach((box) => {
      box.style.opacity = "1";
      box.style.transform = "translateY(0)";
    });
  }

  // Scroll To Top Button
  if (scrollY >= 600) {
    i.style.cssText = `
    right: 20px; opacity: 1;
    `;
  } else {
    i.style.cssText = `
    right: -40px;
    opacity: 0;
    `;
  }
};
i.onclick = function () {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
};

function startCount(ele) {
  const gool = ele.dataset.gool;
  let count = setInterval(() => {
    ele.textContent++;
    if (ele.textContent === gool) {
      clearInterval(count);
    }
  }, 2000 / gool);
}

time.textContent = new Date().getFullYear();
