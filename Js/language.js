const transition = {
    ar:{
// ==============< index.html >==========================
        // header nav
        AboutNav : "المزيد",
        CategoriesNav : "المنتجات" ,
        DealsNav : "عروضنا",
        ContactusNav : "تواصل معنا",
        // Account
        AccountSettings : "اعدادات الحساب",
        profilesecurity : "إدارة ملفك الشخصي وأمانك",
        login : "تسجيل الدخول",
        CreateAccount : "انضاء حساب جديد",

        // main
        AppleProsuctMain : "منتجات أبل",
        titleMain : "تسوق احدث",
        titleMainAppleModels : "منتجات ابل",
        descMain : "اكتشف قوة وأناقة منتجات أبل الأصلية لأسلوب حياتك الرقمي المتميز بافضل الاسعار",
        ShopNowMain : "تسوق الأن",
        AboutMain : "معلومات عنا",
        dir: "rtl"
    },
    en:{
        // header nav
        AboutNav : "About",
        CategoriesNav : "Categories",
        DealsNav : "Deals",
        ContactusNav : "Contact us",
        // Account
        AccountSettings : "Account Settings",
        profilesecurity : "Manage your profile and security",
        login : "Login",
        CreateAccount : "Create Account",

        // main
        AppleProsuctMain : "Apple Product",
        titleMain : "Shop Latest",
        titleMainAppleModels : "Apple Models",
        descMain : "Discover the power and elegance of genuine Apple products for your exceptional digital lifestyle at the best prices",
        ShopNowMain : "Shop now",
        AboutMain : "About us",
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