/* SUBSTITUA TODO O script.js POR ESTE */

// LOADER
window.addEventListener("load", () => {

  const loader = document.querySelector(".loader");

  loader.style.opacity = "0";

  setTimeout(() => {
    loader.style.display = "none";
  }, 700);

});

// HEADER EFFECT
const header = document.querySelector("header");

window.addEventListener("scroll", () => {

  if(window.scrollY > 80){
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

});

// FAQ
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  question.addEventListener("click", () => {

    item.classList.toggle("active");

    if(answer.style.maxHeight){
      answer.style.maxHeight = null;
    } else {
      answer.style.maxHeight = answer.scrollHeight + "px";
    }

  });

});

// REVEAL ANIMATION
const reveals = document.querySelectorAll(
  ".card, .service-card, .testimonial, .section-title, .contact-container"
);

reveals.forEach(el => {
  el.classList.add("reveal");
});

window.addEventListener("scroll", revealOnScroll);

function revealOnScroll(){

  const triggerBottom = window.innerHeight * 0.85;

  reveals.forEach(el => {

    const top = el.getBoundingClientRect().top;

    if(top < triggerBottom){
      el.classList.add("active");
    }

  });

}

revealOnScroll();

// FORM
const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  const button = form.querySelector("button");

  button.innerHTML = "Enviando...";

  setTimeout(() => {

    button.innerHTML = "Mensagem enviada ✓";

    button.style.background = "#22c55e";

    form.reset();

  }, 1500);

});