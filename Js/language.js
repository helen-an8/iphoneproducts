const transition = {
    ar:{
// ==============< index.html >==========================
        // header nav
        AboutNav : "المزيد",
        CategoriesNav : "المنتجات" ,
        OffersNav : "عروضنا",
        ContactusNav : "تواصل معنا",
        // Account
        AccountSettings : "اعدادات الحساب",
        profilesecurity : "إدارة ملفك الشخصي وأمانك",
        login : "تسجيل الدخول",
        CreateAccount : "انضاء حساب جديد",
        // proucts
        categoryProductIndex : "ايفون",

        // main
        AppleProsuctMain : "منتجات أبل",
        titleMain : "تسوق احدث",
        titleMainAppleModels : "منتجات ابل",
        descMain : "اكتشف قوة وأناقة منتجات أبل الأصلية لأسلوب حياتك الرقمي المتميز بافضل الاسعار",
        ShopNowMain : "تسوق الأن",
        AboutMain : "معلومات عنا",

        // ==============< Contact.html >==========================
        contactTitle : "تواصل معنا",
        ContactDesc : "نحن هنا للإجابة عن إستفساراتك حول منتجات أبل ",
        locationAbout : "اللاذقية , الجمهوية العربية السورية",
        FirstNamecontact : "الإسم الأول",
        lastNamecontact : "الإسم الأخير",
        emailContact : "البريد اللإلكتروني",
        ContactForm : "كيف يمكننا مساعدتك",
        ContactBtnForm : "أرسل الرسالة",
        dir: "rtl"

        
    },
    en:{
        // header nav
        AboutNav : "About",
        CategoriesNav : "Categories",
        OffersNav : "Offers",
        ContactusNav : "Contact us",
        // Account
        AccountSettings : "Account Settings",
        profilesecurity : "Manage your profile and security",
        login : "Login",
        CreateAccount : "Create Account",
        // proucts
        categoryProductId1Index : "IPHONE",
        // main
        AppleProsuctMain : "Apple Product",
        titleMain : "Shop Latest",
        titleMainAppleModels : "Apple Models",
        descMain : "Discover the power and elegance of genuine Apple products for your exceptional digital lifestyle at the best prices",
        ShopNowMain : "Shop now",
        AboutMain : "About us",
// ==============< Contact.html >==========================
        contactTitle : "Contact Us",    
        ContactDesc : "We are here to answer your questions about Apple products",
        locationAbout : "Latakia , syria",
        FirstNamecontact : "First name",
        lastNamecontact : "Last Name",
        emailContact : "Email",
        ContactForm : "How can we help you",
        ContactBtnForm : "Sent a message",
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