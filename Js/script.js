
// slider main
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let index = 0, interval;

const updateUI = (newIndex) => {
  index = newIndex;
  slides.forEach((slide, i) => {
    slide.classList.toggle("opacity-100", i === index);
    slide.classList.toggle("opacity-0", i !== index);
    dots[i].classList.toggle("bg-primary", i === index);
    dots[i].classList.toggle("bg-white/30", i !== index);
  });
};
const startAutoplay = () => {
  clearInterval(interval);
  interval = setInterval(() => updateUI((index + 1) % slides.length), 8000);
};
dots.forEach((dot, i) => {
  dot.onclick = () => { updateUI(i); startAutoplay(); };
});
startAutoplay();
// productName
let productsName = document.querySelectorAll("#productsName li a")
productsName.forEach((productName) => {
  productName.addEventListener("click", (e) => {
    event.preventDefault(e)
    productsName.forEach((item) => {
      item.classList.remove("active")
    })
    productName.classList.add("active")
  })
})

// mobileMenu
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
   menu.classList.toggle('hidden');
}
function toggleAccount(){
  const account = document.getElementById("account")
  account.classList.toggle('hidden');
}

