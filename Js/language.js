const transition = {
    ar:{
        AboutNav : "المزيد",
        CategoriesNav : "المنتجات" ,
        DealsNav : "عروضنا",
        ContactusNav : "تواصل معنا",
        dir: "rtl"
    },
    en:{
        AboutNav : "About",
        CategoriesNav : "Categories",
        DealsNav : "Deals",
        ContactusNav : "Contact us",
        dir: "ltr"
    }
}
function setLanguage(lang){
    const element = document.querySelectorAll("[data-key]")
    element.forEach(el =>{
        const key = el.getAttribute('data-key')
        el.textContent = transition[lang][key]
    })
    document.documentElement.lang = lang
    document.documentElement.dir = transition[lang].dir
    localStorage.setItem("transitionAll" , lang)
}
const savelang = localStorage.getItem("transitionAll")|| "ar"
setLanguage(savelang)