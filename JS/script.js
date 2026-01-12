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
const stats = document.querySelector(".stats");
const numbers = document.querySelectorAll(".stats .number");
let started = false;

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
  if (window.scrollY >= section.offsetTop) {
    progressSpans.forEach((span) => {
      span.style.width = span.dataset.progress;
    });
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
