// Mobile Navigation Toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Typing Animation for "BTDS দ্রূহীণ"
const typedEn = document.getElementById('typedEn');
const typedBn = document.getElementById('typedBn');

const enText = 'BTDS';
const bnText = 'দ্রূহীণ';

let enIndex = 0;
let bnIndex = 0;

function typeBrand() {
  if (enIndex < enText.length) {
    typedEn.textContent += enText.charAt(enIndex);
    enIndex++;
    setTimeout(typeBrand, 140);
  } else if (bnIndex < bnText.length) {
    typedBn.textContent += bnText.charAt(bnIndex);
    bnIndex++;
    setTimeout(typeBrand, 160);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(typeBrand, 350);
});
