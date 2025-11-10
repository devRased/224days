// Hamburger menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    menuToggle.classList.remove('active');
  });
});

// Hero Section
const typedName = document.getElementById('typed-name');
const nameText = "Md Rasedul Islam";
let index = 0;

function typeName() {
  if (index < nameText.length) {
    typedName.textContent += nameText.charAt(index);
    index++;
    setTimeout(typeName, 150); // typing speed
  }
}
window.addEventListener('load', typeName);


// document.addEventListener("DOMContentLoaded", () => {
//   const typedText = document.querySelector(".typed-text");
//   const words = ["Web Developer", "Designer", "Freelancer"];
//   let wordIndex = 0;
//   let charIndex = 0;
//   let isDeleting = false;
//   const typingSpeed = 120;
//   const erasingSpeed = 80;
//   const delayBetweenWords = 1500; // Pause before typing next word

//   function type() {
//     const currentWord = words[wordIndex];
//     if (isDeleting) {
//       typedText.textContent = currentWord.substring(0, charIndex--);
//       if (charIndex < 0) {
//         isDeleting = false;
//         wordIndex = (wordIndex + 1) % words.length;
//         setTimeout(type, 500);
//       } else {
//         setTimeout(type, erasingSpeed);
//       }
//     } else {
//       typedText.textContent = currentWord.substring(0, charIndex++);
//       if (charIndex === currentWord.length) {
//         // isDeleting = true;
//         // setTimeout(type, delayBetweenWords);
//         isDeleting = true;
//         setTimeout(() => type(), delayBetweenWords + 400); // extra delay
//       } else {
//         setTimeout(type, typingSpeed);
//       }
//     }
//   }

//   type();
// });

document.addEventListener("DOMContentLoaded", () => {
  const typedText = document.querySelector("#typed-text");
  if (!typedText) return; // safety

  const words = ["WordPress Developer", "Laravel Developer"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const TYPING_BASE = 120;   // average typing speed (ms)
  const ERASING_BASE = 60;   // average erasing speed (ms)
  const BETWEEN_WORD_DELAY = 1400; // pause after whole word typed (ms)
  const NEXT_WORD_DELAY = 500; // pause after fully deleted before next word (ms)

  function randomize(base) {
    // small randomness to make typing feel natural
    return base + Math.floor(Math.random() * (base * 0.35));
  }

  function tick() {
    const current = words[wordIndex];

    if (!isDeleting) {
      // typing phase — show one more char
      charIndex = Math.min(charIndex + 1, current.length);
      typedText.textContent = current.slice(0, charIndex);

      if (charIndex === current.length) {
        // fully typed — pause, then start deleting
        isDeleting = true;
        setTimeout(tick, BETWEEN_WORD_DELAY);
        return;
      } else {
        setTimeout(tick, randomize(TYPING_BASE));
        return;
      }
    } else {
      // deleting phase — remove one char
      charIndex = Math.max(charIndex - 1, 0);
      typedText.textContent = current.slice(0, charIndex);

      if (charIndex === 0) {
        // fully deleted — move to next word after brief pause
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, NEXT_WORD_DELAY);
        return;
      } else {
        setTimeout(tick, randomize(ERASING_BASE));
        return;
      }
    }
  }

  // start typing loop
  tick();
});


