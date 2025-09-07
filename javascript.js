const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
 navLinks.classList.toggle("open");

 const isOpen = navLinks.classList.contains("open");
 menuBtnIcon.setAttribute("class", isOpen? "ri-close-line" :"ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
})

// const scrollRevealOption = {
//     distance: '50px',
//     origin:'bottom',
//     duration:1000,
// };

// scrollReveal().reveal(".header__image img", {
//     ...scrollRevealOption,
//     origin: "right",
// })

// create ScrollReveal instance
const sr = ScrollReveal();

// options
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

// apply to element
sr.reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right", // this overrides bottom for this selector
});

sr.reveal(".header__content h1", {
  ...scrollRevealOption,
  delay:500,
});

sr.reveal(".header__content p", {
  ...scrollRevealOption,
  delay:1000,
});

sr.reveal(".header__content form", {
  ...scrollRevealOption,
  delay:1500,
});

sr.reveal(".header__content .bar", {
  ...scrollRevealOption,
  delay:2000,
});

sr.reveal(".header__image__card", {
  duration:1000,
  interval:500,
  delay:2500,
});
