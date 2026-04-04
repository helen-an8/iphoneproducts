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

//============< responsiveHeaderNav >=====================
function toggleresponsiveHeaderNav() {
  const respnonsiveheader = document.getElementById('responsiveHeaderNav');
   respnonsiveheader.classList.toggle('hidden');
}

//=============< hidden Account >=================
function toggleAccount(){
  const account = document.getElementById("account")
  account.classList.toggle('hidden');
}
//=============< products >======================
        // Check saved theme
// if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
//     document.documentElement.classList.add('dark') || light
// }
const allproductsapp = document.querySelector("#allproductsapp")
const allproducts = [
  {
    id : 1,
    image : "image/iphone16Product.webp",
    category : "IPHONE" ,
    name : "iPhone 16",
    Properties : "48MP Fusion + Ultra Wide AF",
    price : "1014$",
    UserReviews : "4.4"
  },
  {
    id : 2,
    image : "image/ipadproProduct.webp",
    category : "IPAD" ,
    name : "iPad pro",
    Properties : "Tandem OLED Ultra Retina XDR",
    price : "1277$",
    UserReviews : "3.4"
  },
  {
    id : 3,
    image : "image/macbookNeoProduct.webp",
    category : "MAC" ,
    name : "MacBook Neo",
    Properties : "A18 Pro chip",
    price : "797$",
    UserReviews : "4.5"
  },
  {
    id : 4,
    image : "image/AppleWatchSeries11product.webp",
    category : "WATCH" ,
    name : "Apple Watch Series 11",
    Properties : "Advanced Hypertension Monitoring",
    price : "569$",
    UserReviews : "4.2"
  },
    {
    id : 5,
    image : "image/AirPodsPro3Product.webp",
    category : "AIRPODS" ,
    name : "AirPods Pro 3",
    Properties : "Heart Rate Sensing",
    price : "248$",
    UserReviews : "4.8"
  },
    {
    id : 6,
    image : "image/AirPodsMaxProduct.webp",
    category : "AIRPODS" ,
    name : "AirPods Max",
    Properties : "High-Fidelity Audio",
    price : "600$",
    UserReviews : "4.6"
  },
    {
    id : 7,
    image : "image/AppleiPhone17ProProduct.webp",
    category : "IPHONE" ,
    name : "iPhone 17 Pro",
    Properties : "A19 Pro Chip",
    price : "1516$",
    UserReviews : "4.8"
  },
    {
    id : 8,
    image : "image/MacBookProProduct.webp",
    category : "MAC" ,
    name : "MacBook Pro",
    Properties : "M5 Pro/Max Chip",
    price : "2201$",
    UserReviews : "4.4"
  },

]
function renderproducts(products = allproducts){
  allproductsapp.innerHTML = ""
  products.forEach((product) =>{
    allproductsapp.innerHTML += `
      <div class="product-card group bg-white dark:bg-slate-900/50 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 transition-all shadow-lg  hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1">
        <div class="relative aspect-square overflow-hidden bg-slate-50 dark:bg-slate-800/50">
        <div class="absolute top-4 right-3 text-lg z-40 ">
          <i class="fa-regular fa-heart cursor-pointer absolute top-0 right-0" onclick="toggleHeart(this)"></i>  
          <i class="fa-solid fa-heart faheart text-red-600 hidden absolute top-0 right-0 z-10" onclick="toggleHeart(this)"></i>
        </div>
        
        <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 p-9" data-alt="Minimalist laptop with metallic finish" loading="lazy" src="${product.image}"/>
          <div class="quick-add absolute inset-x-4 bottom-4 opacity-0 transform translate-y-4 transition-all duration-300">
            <button class="w-full py-3 bg-primary text-white font-bold rounded-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
              <a class="material-symbols-outlined text-sm">add_shopping_cart</a> Quick Add
            </button>
          </div>
        </div>
        <div class="p-5">
          <p class="text-xs font-bold text-primary/70 uppercase tracking-widest mb-1">${product.category}</p>
          <h4 class="text-lg font-bold group-hover:text-primary transition-colors">${product.name}</h4>
          <p class="text-slate-500 dark:text-slate-400 text-sm mb-3">${product.Properties}</p>
          <div class="flex items-center justify-between">
            <span class="text-lg  font-medium">${product.price}</span>
            <div class="flex items-center text-amber-500">
            <i class="fa-solid fa-star text-xs"></i>
            <span class="text-xs font-bold ml-1 text-slate-600 dark:text-slate-400">${product.UserReviews}/5</span>
            </div>
          </div>
        </div>
      </div>
    `
  })
}

function toggleHeart(clickedHeart) {
  const parent = clickedHeart.parentElement;
  const regular = parent.querySelector(".fa-regular");
  const solid = parent.querySelector(".fa-solid");
  
  regular.classList.toggle("hidden");
  solid.classList.toggle("hidden");
}
//==================< filter >========================
let productsName = document.querySelectorAll(".productsName li a")
productsName.forEach((productName) => {
  productName.addEventListener("click", (e) => {
    event.preventDefault()
    // design nav product name
    productsName.forEach((item) => {
      item.classList.remove("active")
    })
    productName.classList.add("active")
    // categroy filter
    const cat = productName.getAttribute("data-category")
    const filtered = cat ? allproducts.filter(item => item.category === cat) : allproducts
    renderproducts(filtered)
  })
})
renderproducts(allproducts)
