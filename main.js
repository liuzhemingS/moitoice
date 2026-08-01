let header = document.getElementById('header-divider');
let header_svg = document.getElementById('img-svg');

let current_language_div = document.getElementById('current-language-div');
let options_menu_ul = document.getElementById('options-menu-ul');
let toggleable_arrow = document.getElementById('down-arrow-icon');
let current_language_text = document.getElementById('current-language-text');
let menu_icon = document.getElementById('menu-icon');
let activeLanguage;
let es_li = document.getElementById('es-opt');
let en_li = document.getElementById('en-opt');
let gl_li = document.getElementById('gl-opt');
const usersMainLang = (navigator.language || navigator.userLanguage || 'en').split('-')[0];

let menuIcon = document.getElementById('menu-icon');
let navbarUl = document.querySelector('.navbar-container-ul')
let header__navbar__sec = document.querySelector('.header-nav-section')
let liItems = document.querySelectorAll('.li-items');
let dropdownMenu = document.querySelector('.dropdown-menu-div');
const hBtn = document.querySelector(".btn-one");
const html =document.getElementById('html');
const blockscroll =  e => e.preventDefault();
const navLinks = document.querySelectorAll(".nav-link");

const year_span = document.getElementById('year-span');
year_span.textContent = new Date().getFullYear();

/*footer*/
document.querySelectorAll('.footer-heading').forEach(heading => {
    heading.addEventListener('click', () => {
        if (window.innerWidth >= 768) return; // no hacer nada en desktop
        const col = heading.closest('.footer-col');
        col.classList.toggle('openSec');
    });
});


const navoffsetHeight = header.offsetHeight;
document.documentElement.style.setProperty('--scroll-padding', navoffsetHeight + 1 + "px")
console.log(navoffsetHeight)

console.log(usersMainLang)

  hBtn.addEventListener("click", () => {
    const currentState = hBtn.getAttribute("data-state");

    if (currentState == "closed") {
      hBtn.setAttribute("data-state", "opened");
      hBtn.setAttribute("aria-expanded", "true");
      toggle__hMenu();
    } else {
      hBtn.setAttribute("data-state", "closed");
      hBtn.setAttribute("aria-expanded", "false");
      close__hMenu();
    }
  });
navLinks.forEach(e => {
    e.addEventListener('click', ()=>{
    close__hMenu();
})
});
function toggle__hMenu(){
        liItems.forEach(e => e.classList.add('show'));
        navbarUl.classList.add('show');
        dropdownMenu.classList.add('show');
        header__navbar__sec.classList.add('show');
        document.body.classList.add('noScroll');
        html.classList.add('noScroll');

        hBtn.setAttribute("data-state", "opened");
        hBtn.setAttribute("aria-expanded", "true");

        document.addEventListener('touchmove', blockscroll, { passive: false });
    
}
function close__hMenu(){
        liItems.forEach(e => e.classList.remove('show'));
        navbarUl.classList.remove('show');
        dropdownMenu.classList.remove('show');
        header__navbar__sec.classList.remove('show');
        document.body.classList.remove('noScroll');
        html.classList.remove('noScroll');

        hBtn.setAttribute("data-state", "closed");
        hBtn.setAttribute("aria-expanded", "false");

        document.removeEventListener('touchmove', blockscroll, { passive: false });
}

window.addEventListener('scroll', ()=>{
    if (window.scrollY > 10){
        header.classList.add('fixed');
        header_svg.classList.add('out');
        header_svg.setAttribute('hidden', '');
    } else{
        header.classList.remove('fixed');
        header_svg.classList.remove('out');
        header_svg.removeAttribute('hidden', '');
    }
})
document.addEventListener('DOMContentLoaded', ()=>{
    init_setup_lang_onload();
})

/* ---------- Dropdown de idioma: accesible con teclado ---------- */

current_language_div.addEventListener('click', ()=>{
    if(options_menu_ul.style.opacity == 1){
        closeMode();
    }else{
        openMode();
    }
})

const optionsLiList = document.querySelectorAll('.options-li');

function selectLanguage(li){
    const cm = li.querySelector('.checkmark-icon');

    document.querySelectorAll('.checkmark-icon').forEach(icon => {
        icon.style.visibility = "hidden";
    });
    document.querySelectorAll('.options-li').forEach(icon => {
        icon.classList.remove("lang");
    });
    cm.style.visibility = "visible";
    li.classList.add("lang");

    const lang = li.id.slice(0, -4); // "es", "en", "gl"
    current_language_text.textContent = lang.toUpperCase();
    changeLang(lang);

    closeMode();
    current_language_div.focus();
}

optionsLiList.forEach((li, index) => {
    li.addEventListener('click', () => selectLanguage(li));

    li.addEventListener('keydown', (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectLanguage(li);
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            optionsLiList[(index + 1) % optionsLiList.length].focus();
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            optionsLiList[(index - 1 + optionsLiList.length) % optionsLiList.length].focus();
        } else if (e.key === "Escape") {
            e.preventDefault();
            closeMode();
            current_language_div.focus();
        } else if (e.key === "Home") {
            e.preventDefault();
            optionsLiList[0].focus();
        } else if (e.key === "End") {
            e.preventDefault();
            optionsLiList[optionsLiList.length - 1].focus();
        }
    });
});

current_language_div.addEventListener('keydown', (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (options_menu_ul.style.opacity == 1) {
            closeMode();
        } else {
            openMode();
            (document.querySelector('.options-li.lang') || optionsLiList[0]).focus();
        }
    } else if (e.key === "ArrowDown") {
        e.preventDefault();
        openMode();
        optionsLiList[0].focus();
    } else if (e.key === "Escape") {
        closeMode();
    }
});

function openMode(){
    toggleable_arrow.classList.toggle("open");
    options_menu_ul.style.opacity = 1;
    options_menu_ul.style.visibility = "visible";
    current_language_div.setAttribute('aria-expanded', 'true');
}
function closeMode(){
    toggleable_arrow.classList.remove("open");
    options_menu_ul.style.opacity = 0;
    options_menu_ul.style.visibility = "hidden";
    current_language_div.setAttribute('aria-expanded', 'false');
}
function init_setup_lang_onload() {
    document.querySelectorAll('.checkmark-icon').forEach(icon => {
        icon.style.visibility = "hidden";
    });

    document.querySelectorAll('.options-li').forEach(li => {
        li.classList.remove("lang");
    });

    const langMap = {
        en: en_li,
        es: es_li,
        gl: gl_li
    };

    const savedLang = localStorage.getItem("lang");
    const lang = savedLang || usersMainLang || "es";

    const activeLi = langMap[lang] || es_li;

    activeLi.querySelector('.checkmark-icon').style.visibility = "visible";
    activeLi.classList.add("lang");
    current_language_text.textContent = lang.toUpperCase();

    changeLang(lang);
}
function checkActiveLang(){
    return document.querySelector('.checkmark-icon.lang') || null;
}
console.log(checkActiveLang());

/* ---------- Scroll spy de secciones ---------- */

const sections = document.querySelectorAll(".sec");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
        if (entry.isIntersecting) {
            navLinks.forEach((link) => link.classList.remove("activeLink"));
            const matchingLink = document.querySelector(`a[href="#${entry.target.id}"]`);
            if (matchingLink) {
                matchingLink.classList.add("activeLink");
            }
        }
        });
    },
    { threshold: 0.5 } // 50% - Center
);
sections.forEach((sec) => observer.observe(sec));
document.addEventListener("DOMContentLoaded", () => {

    let currentPath = window.location.pathname.split("/").pop();

    if (currentPath === "") {
        currentPath = "index.html";
    }


    const ubicacionLink = document.getElementById('ubicacionHorario-Link');
    const sobreNosotros = document.getElementById('sobreNosotros-Link');
    const avisoLegal = document.getElementById('avisoLegal-link');
    const politicaPrivacidad = document.getElementById('politicaPrivacidad-link');

    if (ubicacionLink && currentPath !== "index.html") {
        ubicacionLink.setAttribute('href', 'index.html#location-and-hour-div');
    }
    if (sobreNosotros && currentPath !== "index.html") {
        sobreNosotros.setAttribute('href', 'index.html#sobre-nosotros-sec');
    }
    if (currentPath !== "legal.html"){
        if (avisoLegal) avisoLegal.setAttribute('href', 'legal.html#aviso-legal');
        if (politicaPrivacidad) politicaPrivacidad.setAttribute('href', 'legal.html#politica-privacidad');
    }


    const links = document.querySelectorAll(".navbar-container-ul a");


    links.forEach((link) => {
        const href = link.getAttribute("href");
        if (!href || href.includes("#")) return;

        const linkPath = href.split("/").pop();

        if (currentPath === linkPath) {
        link.classList.add("activeLink");
        } else {
        link.classList.remove("activeLink");
        }
    });
});

/*menu code bruh*/

const tabsContainer = document.querySelector(".tabs-container");
if (tabsContainer){
    const tabsList = tabsContainer.querySelector("ul");
    const tabPanels = tabsContainer.querySelectorAll(".tabs__panels > div");
    const tabButtons = tabsList.querySelectorAll("a");



tabsList.setAttribute("role", "tablist");

tabsList.querySelectorAll('li').forEach(l => {
    l.setAttribute("role", "presentation");
})

tabButtons.forEach((e, index) => {
    e.setAttribute("role","tab");
    if (index === 0){
        e.setAttribute("aria-selected", "true");
    } else{
        e.setAttribute("tabindex", "-1");
        tabPanels[index].setAttribute("hidden", "");
    }
});

tabPanels.forEach(panel => {
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("tabindex", "0");
});

tabsContainer.addEventListener("click", (e)=>{
    const clickedTab = e.target.closest('a');
    if (!clickedTab) return;
    e.preventDefault();

    switchTab(clickedTab);
})


tabsContainer.addEventListener("keydown", (e) => {
    switch (e.key) {
        case "ArrowLeft":
        moveLeft();
        break;
        case "ArrowRight":
        moveRight();
        break;
        case "Home":
        e.preventDefault();
        switchTab(tabButtons[0]);
        break;
        case "End":
        e.preventDefault();
        switchTab(tabButtons[tabButtons.length - 1]);
        break;
    }
});

function moveLeft() {
    const currentTab = document.activeElement;
    if (!currentTab.parentElement.previousElementSibling) {
        switchTab(tabButtons[tabButtons.length - 1]);
    } else {
        switchTab(currentTab.parentElement.previousElementSibling.querySelector("a"));
    }
}

function moveRight() {
    const currentTab = document.activeElement;
    if (!currentTab.parentElement.nextElementSibling) {
        switchTab(tabButtons[0]);
    } else {
        switchTab(currentTab.parentElement.nextElementSibling.querySelector("a"));
    }
}

function switchTab(newTab){
    const activePanel = tabsContainer.querySelector(newTab.getAttribute("href"));

    tabButtons.forEach(btn => {
        btn.setAttribute("aria-selected", false);
        btn.setAttribute("tabindex", "-1");
    });

    tabPanels.forEach(panel => panel.setAttribute("hidden", true));

    activePanel.removeAttribute("hidden", false);

    newTab.setAttribute("aria-selected", true);
    newTab.setAttribute("tabindex", "0");
    newTab.focus();
}
}

const translations = {
    es: {
        // Navbar
        "abtUs-link": "Sobre Nosotros",
        "Loc-link": "Ubicación y Horarios",
        "menu-link": "Menú",

        // Hero
        "h1-hero": "Yogurt y helados refrescantes",
        "p-hero": "En el corazón de Santiago",
        "cta-hero": "Ver Menú",

        // Sobre nosotros
        "ourStory-abt": "Nuestra historia",
        "span1-abt": "Sobre",
        "span2-abt": "Nosotros",
        "row1-abt": "Todo comenzó con una ilusión: traer un concepto diferente de yogur helado, donde la calidad, la creatividad y la libertad de elegir fueran los protagonistas.",
        "row2-abt": "En Moito Ice creemos que cada persona tiene un sabor favorito y una combinación única. Por eso ofrecemos ingredientes cuidadosamente seleccionados para que puedas crear un helado tan especial como tú.",
        "row3-abt": "Nuestro compromiso es ofrecer un ambiente cercano, productos de calidad y una experiencia que invite a volver una y otra vez.",
        "row4-abt": "Bienvenido a Moito Ice. Tu combinación perfecta empieza aquí.",

        //ubicacion y horarios
        "dir-loc": "Praza do Toural, Santiago de Compostela",
        "h3-horario-loc": "Horario: ",
        "lunMie-loc": "Lun-Míe: ",
        "jueSab-loc": "Jue-Sab: ",
        "Dom-loc": "Dom: ",

        // Footer
        "contacto-foo": "Contacto",
        "loc-foo": "Praza do Toural, Santiago de Compostela",
        "email-foo": "moitoice2026@gmail.com",
        "tuto-foo": "Cómo llegar",
        "legal-foo": "Legal",
        "avisoLegal-foo": "Aviso legal",
        "politicaPrivacidad-foo": "Política de privacidad",
        "redes-foo": "Redes",
        "copyR-foo": "© Moito Ice Frozen Yogurt · Todos los derechos reservados.",

        // Menú
        "helado-btn": "Helados",
        "batido-btn": "Batidos",
        "especiales-btn": "Especiales",
        "topping-extraInfo": "Extra Topping +0,70€",
        "batido-extraInfo": "Añade Helado A Los Batidos +1,40€",
        "tarrinaCono-tab1": "Tarrinas y Conos",
        "tarrinaS-tab1": "Tarrina S · 1 Topping",
        "tarrinaM-tab1": "Tarrina M · 2 Toppings",
        "tarrinaL-tab1": "Tarrina L · 3 Toppings",

        "smoothieNormalFresa-tab2": "Fresa",
        "smoothieNormalMango-tab2": "Mango",
        "smoothieNormalLimon-tab2": "Limón",
        "smoothieNormalMaracuya-tab2": "Maracuyá",
        "smoothieNormalCereza-tab2": "Cereza",
        "smoothieNormalMaracumango-tab2": "Maracumango",
        "smoothieNormalLimCere-tab2": "Limonada de cereza",
        "smoothieNormalFresango-tab2": "Fresango",

        "chocoBatido-tab2": "Choco Batidos",
        "smoothies-smalltext-tab2": "(frutas naturales)",
        "BatidoYogur-smalltext-tab2": "(frutas naturales)",
        
        "batidoYogur-fresa-tab2": "Fresa",
        "batidoYogur-mango-tab2": "Mango",
        "batidoYogur-limon-tab2": "Limón",
        "batidoYogur-maracuya-tab2": "Maracuyá",
        "batidoYogur-frutoRojo-tab2": "Frutos rojos",
        "batidoYogur-platano-tab2": "Plátano",
        "batidoProteico-tab2": "Batido Proteico",
        "batidoProteico-chocoFresa-tab2": "Choco fresa",
        "batidoProteico-vainillaMango-tab2": "Vainilla mango",
        "batidoProteico-chocoBlanco-tab2": "Choco blanco",

        "taroFrappe-tab3": "Taro frappe",

        // Legal
        "h1-legal": "Aviso legal y política de privacidad",
        "avisoLegal-h2-legal": "1. Aviso Legal",
        "identificacion-h3-legal": "Identificación del titular",
        "identificacion-p-legal": "El titular del sitio web es YiYao Chen, con NIF/CIF X8178559N y domicilio en Praza Do Toural 2, 15705, Santiago de Compostela. Para cualquier consulta o contacto, puede dirigirse a través del correo electrónico moitoice2026@gmail.com.",
        "finalidad-h3-legal": "Objeto y finalidad del sitio web",
        "finalidad-p-legal": "Este sitio web tiene carácter exclusivamente informativo y está destinado a ofrecer datos sobre el negocio de Moito Ice, heladería de yogur helado ubicada en Praza do Toural, Santiago de Compostela, Galicia. A través de la web se facilita información sobre el menú, la ubicación y los horarios de apertura. No se realiza venta online ni gestión de pedidos a través de este sitio.",
        "precios-h3-legal": "Exactitud de la información y precios",
        "precios-p-legal": "Los precios, la disponibilidad de productos, los ingredientes y la composición del menú que se muestran en este sitio web tienen un carácter meramente informativo y pueden sufrir modificaciones sin previo aviso. Se recomienda confirmar cualquier dato directamente en el establecimiento antes de realizar una compra. El titular no se responsabiliza de posibles errores tipográficos o desactualizaciones puntuales del contenido.",
        "propiedad-h3-legal": "Propiedad intelectual",
        "propiedad-p-legal": "Los textos, logotipos, diseño gráfico, imágenes y demás elementos propios del sitio web son propiedad exclusiva de Moito Ice, salvo aquellos contenidos que cuenten con licencia de terceros debidamente atribuidos.",
        "enlaces-h3-legal": "Enlaces a sitios de terceros",
        "enlaces-p-legal": "Este sitio web puede contener enlaces a páginas de terceros, como redes sociales (Instagram) o servicios de mapas (Google Maps), sobre cuyo contenido Moito Ice no tiene control ni responsabilidad. El acceso a dichos enlaces se realiza bajo la exclusiva responsabilidad del usuario, quedando sujeto a las condiciones de uso y políticas de privacidad de cada sitio de destino.",
        "legislacion-h3-legal": "Legislación aplicable y jurisdicción",
        "legislacion-p-legal": "Para cualquier cuestión litigiosa derivada del uso de este sitio web, será de aplicación la legislación española. Las partes se someten expresamente a la jurisdicción de los juzgados y tribunales de Santiago de Compostela, renunciando a cualquier otro fuero que pudiera corresponderles.",
        "politica-h2-legal": "Política de Privacidad",
        "responsable-h3-legal": "Responsable del tratamiento",
        "responsable-p-legal": "Los datos de identificación del responsable del tratamiento de esta web se encuentran disponibles en el Aviso Legal. Para cualquier cuestión relativa a la protección de sus datos personales, puede contactar con el responsable en moitoice2026@gmail.com.",
        "datos-h3-legal": "Datos que tratamos",
        "datos-p1-legal": "Este sitio web no recoge, almacena ni procesa datos personales de sus visitantes a través de formularios, cookies de seguimiento o sistemas de analítica propios.",
        "datos-p2-legal": "El único dato personal tratado directamente por el titular es el correo electrónico de quienes contacten voluntariamente a través de moitoice2026@gmail.com. Dicho dato se utilizará exclusivamente para responder a la consulta realizada, no será cedido a terceros bajo ningún concepto, y el usuario puede solicitar su eliminación en cualquier momento escribiendo a esa misma dirección",
        "finalidad-h3-priv-legal": "Finalidad y legitimación",
        "finalidad-p-priv-legal": "La finalidad del tratamiento del correo electrónico recibido es exclusivamente atender y responder a las consultas planteadas voluntariamente por el usuario. La base legal para este tratamiento es el consentimiento del usuario, otorgado al iniciar voluntariamente el contacto.",
        "hosting-h3-legal": "Alojamiento web (hosting)",
        "hosting-p1-legal": "Este sitio web está alojado en GitHub Pages, un servicio proporcionado por GitHub, Inc. (88 Colin P Kelly Jr St, San Francisco, CA 94107, Estados Unidos). Al acceder a esta web, GitHub procesa automáticamente ciertos datos técnicos de forma inherente al funcionamiento de cualquier servidor web, incluyendo la dirección IP, tipo de navegador y fecha/hora de acceso, con el fin de prestar el servicio de alojamiento y garantizar su seguridad. Estos datos no son accesibles para el titular de esta web.",
        "hosting-p2-legal": "Para mostrar el mapa de ubicación de la tienda, esta web utiliza OpenStreetMap a través de la librería Leaflet. Al cargar el mapa, el servicio de mapas puede recibir automáticamente la dirección IP de quien lo visualiza, de forma similar a cualquier otro recurso alojado externamente.",
        "hosting-p3-legal": 'Esta transferencia de datos fuera del Espacio Económico Europeo se realiza bajo las garantías establecidas por GitHub, Inc. Puede consultar su política de privacidad completa en: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noopener noreferrer">docs.github.com/en/site-policy/privacy-policies/github-privacy-statement</a>',
        "localstorage-h3-legal": "Almacenamiento local del navegador",
        "localstorage-p-legal": "Esta web guarda en el propio navegador del usuario, mediante la tecnología <code>localStorage</code>, la preferencia de idioma seleccionada, con el único fin de recordarla en futuras visitas. Esta información se almacena únicamente en el dispositivo del usuario, no se transmite a ningún servidor ni es accesible por el titular de esta web, y puede eliminarse en cualquier momento borrando los datos de navegación del navegador.",
        "conservacion-h3-legal": "Conservación de los datos",
        "conservacion-p-legal": "Los correos electrónicos recibidos se conservarán únicamente durante el tiempo necesario para atender la consulta realizada, salvo que exista una obligación legal que exija su conservación durante un plazo mayor.",
        "derechos-h3-legal": "Derechos del usuario",
        "derechos-p-legal": "El usuario tiene derecho a acceder, rectificar y suprimir sus datos, así como a solicitar la limitación de su tratamiento, oponerse al mismo y solicitar la portabilidad de sus datos, escribiendo a moitoice2026@gmail.com. Asimismo, tiene derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es) si considera que el tratamiento de sus datos no se ajusta a la normativa vigente.",
        "cambios-h3-legal": "Cambios en esta política",
        "cambios-p-legal": "Esta política de privacidad puede ser actualizada para adaptarse a novedades legislativas o cambios en el funcionamiento de la web. Se recomienda revisarla periódicamente.",
    
        //extra adjustment lol
        "menu-main-title": "Menú de Moito Ice — Helados, Batidos y Especiales",
        "og-description": "Descubre nuestro menú de yogur helado, batidos artesanales y especialidades deliciosas en Santiago de Compostela.",
        "og-title": "Moito Ice Frozen Yogurt & Helados",
        "meta-description": "Yogur helado y helados artesanales en el corazón de Santiago de Compostela. Elige tus toppings favoritos en Moito Ice.",
        "meta-description-l": "Consulta el aviso legal y la política de privacidad de Moito Ice, incluyendo información sobre el titular del sitio, el tratamiento de datos personales y el uso de servicios como GitHub Pages y OpenStreetMap.",
        "meta-description-m": "Consulta el menú de Moito Ice en Santiago de Compostela: yogur helado, helados artesanales, bubble waffles, batidos, smoothies y toppings para personalizar tu postre favorito.",
        "logo-alt": "Moito Ice Frozen Yogurt. Ir a la página de inicio",
        "hero-img": "Un bubble gofre con toppings de Moito Ice Frozen Yogurt",
        "img-frame-abtUs": "Exterior de la heladería Moito Ice en Santiago de Compostela",
        "title-index": "Moito Ice",
        "title-menu": "Menú de Helados, Batidos y Gofres — Moito Ice",
        "title-legal": "Aviso Legal y Política de Privacidad — Moito Ice",
        "batidoYogur-tab2": "Batido Yogur",
        "2toppingHelado-tab1": "2 Toppings + Helado",
        "bubbleGofre-tab1": "Bubble Gofre",
        "cono-tab1": "Cono · 1 Topping",
        "alergenos-tab3": "Alérgenos",
        "lacteo-tab3": "Lácteo",
        "gluten-tab3": "Gluten",
        "frutosCascara-tab3": "Frutos de cáscara",
        "pinaColada-tab3": "Piña colada",
        "smoothies-tab2": "Smoothies",
        "creditos-h2-legal": "Créditos",
        "creditos-p-legal": "Los iconos de alérgenos utilizados en este sitio web proceden del recurso “Allergen Icons Pack”, creado por Guillaume Hamburger (Dn'D) y publicado en Figma Community.",
        "link-p-legal": 'Recurso original: <a target="_blank" rel="noopener noreferrer" href="https://www.figma.com/community/file/984131502697701478/allergen-icons-pack">https://www.figma.com/community/file/984131502697701478/allergen-icons-pack</a>',
    },

    en: {
        // Navbar
        "abtUs-link": "About Us",
        "Loc-link": "Location & Hours",
        "menu-link": "Menu",


        // Hero
        "h1-hero": "Refreshing frozen yogurt and ice cream",
        "p-hero": "In the heart of Santiago",
        "cta-hero": "View Menu",

        // About us
        "ourStory-abt": "Our story",
        "span1-abt": "About",
        "span2-abt": "Us",
        "row1-abt": "It all started with a dream: to bring a different frozen yogurt concept where quality, creativity, and the freedom to choose take center stage.",
        "row2-abt": "At Moito Ice we believe everyone has a favorite flavor and a unique combination. That's why we carefully select our ingredients so you can create a frozen treat that's as special as you are.",
        "row3-abt": "Our commitment is to offer a welcoming atmosphere, quality products, and an experience that keeps you coming back again and again.",
        "row4-abt": "Welcome to Moito Ice. Your perfect combination starts here.",

        //ubicacion y horarios
        "dir-loc": "Praza do Toural, Santiago de Compostela",
        "h3-horario-loc": "Opening Hours: ",
        "lunMie-loc": "Mon-Weds: ",
        "jueSab-loc": "Thurs-Sat: ",
        "Dom-loc": "Sun: ",

        // Footer
        "contacto-foo": "Contact",
        "loc-foo": "Praza do Toural, Santiago de Compostela",
        "email-foo": "moitoice2026@gmail.com",
        "tuto-foo": "Get directions",
        "legal-foo": "Legal",
        "avisoLegal-foo": "Legal notice",
        "politicaPrivacidad-foo": "Privacy policy",
        "redes-foo": "Social",
        "copyR-foo": "© Moito Ice Frozen Yogurt · All rights reserved.",

        // Menu
        "helado-btn": "Ice Cream",
        "batido-btn": "Milkshakes",
        "especiales-btn": "Specials",
        "topping-extraInfo": "Extra topping +€0.70",
        "batido-extraInfo": "Add ice cream to milkshakes +€1.40",
        "tarrinaCono-tab1": "Cups & Cones",
        "tarrinaS-tab1": "Small Cup · 1 Topping",
        "tarrinaM-tab1": "Medium Cup · 2 Toppings",
        "tarrinaL-tab1": "Large Cup · 3 Toppings",
        "smoothieNormalFresa-tab2": "Strawberry",
        "smoothieNormalMango-tab2": "Mango",
        "smoothieNormalLimon-tab2": "Lemon",
        "smoothieNormalMaracuya-tab2": "Passion fruit",
        "smoothieNormalCereza-tab2": "Cherry",
        "smoothieNormalMaracumango-tab2": "Passion fruit & Mango",
        "smoothieNormalLimCere-tab2": "Cherry lemonade",
        "smoothieNormalFresango-tab2": "Strawberry & Mango",

        "chocoBatido-tab2": "Chocolate Milkshakes",
        "smoothies-smalltext-tab2": "(fresh fruit)",
        "BatidoYogur-smalltext-tab2": "(fresh fruit)",

        "batidoYogur-fresa-tab2": "Strawberry",
        "batidoYogur-mango-tab2": "Mango",
        "batidoYogur-limon-tab2": "Lemon",
        "batidoYogur-maracuya-tab2": "Passion fruit",
        "batidoYogur-frutoRojo-tab2": "Red berries",
        "batidoYogur-platano-tab2": "Banana",

        "batidoProteico-tab2": "Protein Shake",
        "batidoProteico-chocoFresa-tab2": "Chocolate Strawberry",
        "batidoProteico-vainillaMango-tab2": "Vanilla Mango",
        "batidoProteico-chocoBlanco-tab2": "White Chocolate",

        "taroFrappe-tab3": "Taro Frappe",

        // Legal
        "h1-legal": "Legal notice and privacy policy",
        "avisoLegal-h2-legal": "1. Legal Notice",
        "identificacion-h3-legal": "Owner identification",
        "identificacion-p-legal": "The owner of this website is YiYao Chen, with Tax ID X8178559N and registered address at Praza Do Toural 2, 15705, Santiago de Compostela. For any questions or inquiries, please contact us at moitoice2026@gmail.com.",
        "finalidad-h3-legal": "Purpose of the website",
        "finalidad-p-legal": "This website is for informational purposes only and is intended to provide information about Moito Ice, a frozen yogurt shop located in Praza do Toural, Santiago de Compostela, Galicia. The website provides information about the menu, location, and opening hours. No online sales or order management is carried out through this website.",
        "precios-h3-legal": "Accuracy of information and prices",
        "precios-p-legal": "Prices, product availability, ingredients, and menu information displayed on this website are for informational purposes only and may change without prior notice. Customers are advised to confirm any information directly at the shop before making a purchase. The owner is not responsible for typographical errors or temporary outdated information.",
        "propiedad-h3-legal": "Intellectual property",
        "propiedad-p-legal": "The texts, logos, graphic design, images, and other elements of this website are the exclusive property of Moito Ice, except for content properly attributed under third-party licenses.",
        "enlaces-h3-legal": "Links to third-party websites",
        "enlaces-p-legal": "This website may contain links to third-party websites, such as social media platforms (Instagram) or map services (Google Maps), over which Moito Ice has no control or responsibility. Access to these links is at the user's own risk and is subject to the terms of use and privacy policies of each destination website.",
        "legislacion-h3-legal": "Applicable law and jurisdiction",
        "legislacion-p-legal": "Any dispute arising from the use of this website shall be governed by Spanish law. The parties expressly submit to the jurisdiction of the courts of Santiago de Compostela, waiving any other jurisdiction that may correspond to them.",
        "politica-h2-legal": "Privacy Policy",
        "responsable-h3-legal": "Data controller",
        "responsable-p-legal": "The identification details of the controller responsible for this website are available in the Legal Notice. For any questions regarding the protection of your personal data, you can contact the controller at moitoice2026@gmail.com.",
        "datos-h3-legal": "Data we process",
        "datos-p1-legal": "This website does not collect, store, or process personal data from its visitors through forms, tracking cookies, or its own analytics systems.",
        "datos-p2-legal": "The only personal data processed directly by the controller is the email address of those who voluntarily contact us through moitoice2026@gmail.com. This data will be used exclusively to respond to the inquiry made, will not be shared with third parties under any circumstances, and the user may request its deletion at any time by writing to the same address",
        "finalidad-h3-priv-legal": "Purpose and legal basis",
        "finalidad-p-priv-legal": "The purpose of processing the email received is exclusively to address and respond to inquiries voluntarily raised by the user. The legal basis for this processing is the user's consent, given by voluntarily initiating contact.",
        "hosting-h3-legal": "Web hosting",
        "hosting-p1-legal": "This website is hosted on GitHub Pages, a service provided by GitHub, Inc. (88 Colin P Kelly Jr St, San Francisco, CA 94107, United States). When accessing this website, GitHub automatically processes certain technical data inherent to the operation of any web server, including IP address, browser type, and date/time of access, in order to provide the hosting service and ensure its security. This data is not accessible to the owner of this website.",
        "hosting-p2-legal": "To display the store location map, this website uses OpenStreetMap through the Leaflet library. When the map loads, the mapping service may automatically receive the IP address of the person viewing it, similar to any other externally hosted resource.",
        "hosting-p3-legal": 'This transfer of data outside the European Economic Area is carried out under the safeguards established by GitHub, Inc. You can view their full privacy policy at: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noopener noreferrer">docs.github.com/en/site-policy/privacy-policies/github-privacy-statement</a>',
        "localstorage-h3-legal": "Local browser storage",
        "localstorage-p-legal": "This website stores the selected language preference in the user's own browser using <code>localStorage</code> technology, solely to remember it on future visits. This information is stored only on the user's device, is never transmitted to any server, is not accessible to the owner of this website, and can be deleted at any time by clearing the browser's browsing data.",
        "conservacion-h3-legal": "Data retention",
        "conservacion-p-legal": "Emails received will be kept only for as long as necessary to address the inquiry made, unless a legal obligation requires a longer retention period.",
        "derechos-h3-legal": "User rights",
        "derechos-p-legal": "Users have the right to access, rectify, and delete their data, as well as to request restriction of processing, object to it, and request data portability, by writing to moitoice2026@gmail.com. Users also have the right to file a complaint with the Spanish Data Protection Agency (www.aepd.es) if they believe their data is not being processed in accordance with applicable regulations.",
        "cambios-h3-legal": "Changes to this policy",
        "cambios-p-legal": "This privacy policy may be updated to reflect legislative changes or changes to how the website operates. We recommend reviewing it periodically.",
        
        //extra adjustment lol
        "menu-main-title": "Moito Ice Menu — Frozen Yogurts / Ice cream, Milkshakes and Specials",
        "og-description": "Discover our menu of frozen yogurt, artisan milkshakes, and delicious specials in Santiago de Compostela.",
        "og-title": "Moito Ice Frozen Yogurt & Ice Cream",
        "meta-description": "Frozen yogurt and artisan ice cream in the heart of Santiago de Compostela. Choose your favorite toppings at Moito Ice.",
        "meta-description-l": "Read the legal notice and privacy policy of Moito Ice, including information about the website owner, the processing of personal data, and the use of services such as GitHub Pages and OpenStreetMap.",
        "meta-description-m": "Browse the Moito Ice menu in Santiago de Compostela, featuring frozen yogurt, artisan ice cream, bubble waffles, milkshakes, smoothies, and a wide selection of toppings to customize your favorite dessert.",
        "logo-alt": "Moito Ice Frozen Yogurt. Go to homepage",
        "hero-img": "A bubble waffle with toppings from Moito Ice Frozen Yogurt",
        "img-frame-abtUs": "Exterior of the Moito Ice ice cream shop in Santiago de Compostela",
        "title-index": "Moito Ice",
        "title-menu": "Ice Cream, Milkshakes & Waffles Menu — Moito Ice",
        "title-legal": "Legal Notice & Privacy Policy — Moito Ice",
        "batidoYogur-tab2": "Frozen Yogurt Milkshake",
        "2toppingHelado-tab1": "2 Toppings + Ice Cream",
        "bubbleGofre-tab1": "Bubble Waffle",
        "cono-tab1": "Cone · 1 Topping",
        "alergenos-tab3": "Allergens",
        "lacteo-tab3": "Dairy",
        "gluten-tab3": "Gluten",
        "frutosCascara-tab3": "Tree nuts",
        "pinaColada-tab3": "Piña Colada",
        "smoothies-tab2": "Smoothies",
        "creditos-h2-legal": "Credits",
        "creditos-p-legal": "The allergen icons used on this website are from the “Allergen Icons Pack” resource created by Guillaume Hamburger (Dn'D) and published on Figma Community.",
        "link-p-legal": 'Original resource: <a target="_blank" rel="noopener noreferrer" href="https://www.figma.com/community/file/984131502697701478/allergen-icons-pack">https://www.figma.com/community/file/984131502697701478/allergen-icons-pack</a>',
    },

    gl: {
        // Navbar
        "abtUs-link": "Sobre Nós",
        "Loc-link": "Localización e Horarios",
        "menu-link": "Menú",

        // Hero
        "h1-hero": "Iogur xeado e xeados refrescantes",
        "p-hero": "No corazón de Santiago",
        "cta-hero": "Ver Menú",

        // Sobre nós
        "ourStory-abt": "A nosa historia",
        "span1-abt": "Sobre",
        "span2-abt": "Nós",
        "row1-abt": "Todo comezou cunha ilusión: traer un concepto diferente de iogur xeado, onde a calidade, a creatividade e a liberdade de elixir fosen as protagonistas.",
        "row2-abt": "En Moito Ice cremos que cada persoa ten un sabor favorito e unha combinación única. Por iso ofrecemos ingredientes coidadosamente seleccionados para que poidas crear un xeado tan especial coma ti.",
        "row3-abt": "O noso compromiso é ofrecer un ambiente próximo, produtos de calidade e unha experiencia que convide a volver unha e outra vez.",
        "row4-abt": "Benvido a Moito Ice. A túa combinación perfecta comeza aquí.",

        //ubicacion y horarios
        "dir-loc": "Praza do Toural, Santiago de Compostela",
        "h3-horario-loc": "Horario: ",
        "lunMie-loc": "Lun-Mér: ",
        "jueSab-loc": "Xov-Sáb: ",
        "Dom-loc": "Dom: ",

        // Footer
        "contacto-foo": "Contacto",
        "loc-foo": "Praza do Toural, Santiago de Compostela",
        "email-foo": "moitoice2026@gmail.com",
        "tuto-foo": "Como chegar",
        "legal-foo": "Legal",
        "avisoLegal-foo": "Aviso legal",
        "politicaPrivacidad-foo": "Política de privacidade",
        "redes-foo": "Redes",
        "copyR-foo": "© Moito Ice Frozen Yogurt · Todos os dereitos reservados.",

        // Menú
        "helado-btn": "Xeados",
        "batido-btn": "Batidos",
        "especiales-btn": "Especiais",
        "topping-extraInfo": "Extra topping +0,70€",
        "batido-extraInfo": "Engade xeado aos batidos +1,40€",
        "tarrinaCono-tab1": "Terrinas e Conos",
        "tarrinaS-tab1": "Terrina S · 1 Topping",
        "tarrinaM-tab1": "Terrina M · 2 Toppings",
        "tarrinaL-tab1": "Terrina L · 3 Toppings",
        "smoothieNormalFresa-tab2": "Amorodo",
        "smoothieNormalMango-tab2": "Mango",
        "smoothieNormalLimon-tab2": "Limón",
        "smoothieNormalMaracuya-tab2": "Maracuxá",
        "smoothieNormalCereza-tab2": "Cereixa",
        "smoothieNormalMaracumango-tab2": "Maracuxá e Mango",
        "smoothieNormalLimCere-tab2": "Limonada de cereixa",
        "smoothieNormalFresango-tab2": "Amorodo e Mango",

        "chocoBatido-tab2": "Batidos de Chocolate",
        "smoothies-smalltext-tab2": "(froitas naturais)",
        "BatidoYogur-smalltext-tab2": "(froitas naturais)",

        "batidoYogur-fresa-tab2": "Amorodo",
        "batidoYogur-mango-tab2": "Mango",
        "batidoYogur-limon-tab2": "Limón",
        "batidoYogur-maracuya-tab2": "Maracuxá",
        "batidoYogur-frutoRojo-tab2": "Froitos vermellos",
        "batidoYogur-platano-tab2": "Plátano",

        "batidoProteico-tab2": "Batido Proteico",
        "batidoProteico-chocoFresa-tab2": "Chocolate e Amorodo",
        "batidoProteico-vainillaMango-tab2": "Vainilla e Mango",
        "batidoProteico-chocoBlanco-tab2": "Chocolate Branco",

        "taroFrappe-tab3": "Taro Frappe",

        // Legal
        "h1-legal": "Aviso legal e política de privacidade",
        "avisoLegal-h2-legal": "1. Aviso Legal",
        "identificacion-h3-legal": "Identificación da persoa titular",
        "identificacion-p-legal": "A persoa titular do sitio web é YiYao Chen, con NIF/CIF X8178559N e domicilio en Praza Do Toural 2, 15705, Santiago de Compostela. Para calquera consulta ou contacto pode dirixirse ao correo electrónico moitoice2026@gmail.com.",
        "finalidad-h3-legal": "Obxecto e finalidade do sitio web",
        "finalidad-p-legal": "Este sitio web ten carácter exclusivamente informativo e está destinado a ofrecer datos sobre o negocio de Moito Ice, xeadería de iogur xeado situada na Praza do Toural, Santiago de Compostela, Galicia. A través da web facilítase información sobre o menú, a localización e os horarios de apertura. Non se realiza venda en liña nin xestión de pedidos a través deste sitio.",
        "precios-h3-legal": "Exactitude da información e prezos",
        "precios-p-legal": "Os prezos, a dispoñibilidade dos produtos, os ingredientes e a composición do menú que aparecen neste sitio web teñen un carácter meramente informativo e poden sufrir modificacións sen aviso previo. Recoméndase confirmar calquera dato directamente no establecemento antes de realizar unha compra. A persoa titular non se responsabiliza de posibles erros tipográficos ou desactualizacións puntuais do contido.",
        "propiedad-h3-legal": "Propiedade intelectual",
        "propiedad-p-legal": "Os textos, logotipos, deseño gráfico, imaxes e demais elementos propios do sitio web son propiedade exclusiva de Moito Ice, agás aqueles contidos que conten con licenza de terceiros debidamente atribuídos.",
        "enlaces-h3-legal": "Ligazóns a sitios de terceiros",
        "enlaces-p-legal": "Este sitio web pode conter ligazóns a páxinas de terceiros, como redes sociais (Instagram) ou servizos de mapas (Google Maps), sobre cuxo contido Moito Ice non ten control nin responsabilidade. O acceso a esas ligazóns realízase baixo a exclusiva responsabilidade da persoa usuaria, quedando suxeito ás condicións de uso e políticas de privacidade de cada sitio de destino.",
        "legislacion-h3-legal": "Lexislación aplicable e xurisdición",
        "legislacion-p-legal": "Para calquera cuestión litigiosa derivada do uso deste sitio web será de aplicación a lexislación española. As partes sométense expresamente á xurisdición dos xulgados e tribunais de Santiago de Compostela, renunciando a calquera outro foro que puidese corresponderlles.",
        "politica-h2-legal": "Política de Privacidade",
        "responsable-h3-legal": "Responsable do tratamento",
        "responsable-p-legal": "Os datos de identificación do responsable do tratamento desta web atópanse dispoñibles no Aviso Legal. Para calquera cuestión relativa á protección dos seus datos persoais, pode contactar co responsable en moitoice2026@gmail.com.",
        "datos-h3-legal": "Datos que tratamos",
        "datos-p1-legal": "Este sitio web non recolle, almacena nin procesa datos persoais das súas persoas visitantes a través de formularios, cookies de seguimento ou sistemas de analítica propios.",
        "datos-p2-legal": "O único dato persoal tratado directamente polo titular é o correo electrónico de quen contacte voluntariamente a través de moitoice2026@gmail.com. Este dato utilizarase exclusivamente para responder á consulta realizada, non será cedido a terceiros baixo ningún concepto, e a persoa usuaria pode solicitar a súa eliminación en calquera momento escribindo a esa mesma dirección",
        "finalidad-h3-priv-legal": "Finalidade e lexitimación",
        "finalidad-p-priv-legal": "A finalidade do tratamento do correo electrónico recibido é exclusivamente atender e responder ás consultas formuladas voluntariamente pola persoa usuaria. A base legal para este tratamento é o consentimento da persoa usuaria, outorgado ao iniciar voluntariamente o contacto.",
        "hosting-h3-legal": "Aloxamento web (hosting)",
        "hosting-p1-legal": "Este sitio web está aloxado en GitHub Pages, un servizo proporcionado por GitHub, Inc. (88 Colin P Kelly Jr St, San Francisco, CA 94107, Estados Unidos). Ao acceder a esta web, GitHub procesa automaticamente certos datos técnicos de forma inherente ao funcionamento de calquera servidor web, incluíndo o enderezo IP, tipo de navegador e data/hora de acceso, coa fin de prestar o servizo de aloxamento e garantir a súa seguridade. Estes datos non son accesibles para o titular desta web.",
        "hosting-p2-legal": "Para amosar o mapa de localización da tenda, esta web utiliza OpenStreetMap a través da libraría Leaflet. Ao cargar o mapa, o servizo de mapas pode recibir automaticamente o enderezo IP de quen o visualiza, de forma similar a calquera outro recurso aloxado externamente.",
        "hosting-p3-legal": 'Esta transferencia de datos fóra do Espazo Económico Europeo realízase baixo as garantías establecidas por GitHub, Inc. Pode consultar a súa política de privacidade completa en: <a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noopener noreferrer">docs.github.com/en/site-policy/privacy-policies/github-privacy-statement</a>',
        "localstorage-h3-legal": "Almacenamento local do navegador",
        "localstorage-p-legal": "Esta web garda no propio navegador da persoa usuaria, mediante a tecnoloxía <code>localStorage</code>, a preferencia de idioma seleccionada, co único fin de lembrala en futuras visitas. Esta información almacénase unicamente no dispositivo da persoa usuaria, non se transmite a ningún servidor nin é accesible polo titular desta web, e pode eliminarse en calquera momento borrando os datos de navegación do navegador.",
        "conservacion-h3-legal": "Conservación dos datos",
        "conservacion-p-legal": "Os correos electrónicos recibidos conservaranse unicamente durante o tempo necesario para atender a consulta realizada, salvo que exista unha obriga legal que esixa a súa conservación durante un prazo maior.",
        "derechos-h3-legal": "Dereitos da persoa usuaria",
        "derechos-p-legal": "A persoa usuaria ten dereito a acceder, rectificar e suprimir os seus datos, así como a solicitar a limitación do seu tratamento, opoñerse a el e solicitar a portabilidade dos seus datos, escribindo a moitoice2026@gmail.com. Así mesmo, ten dereito a presentar unha reclamación ante a Axencia Española de Protección de Datos (www.aepd.es) se considera que o tratamento dos seus datos non se axusta á normativa vixente.",
        "cambios-h3-legal": "Cambios nesta política",
        "cambios-p-legal": "Esta política de privacidade pode ser actualizada para se adaptar a novidades lexislativas ou cambios no funcionamento da web. Recoméndase revisala periodicamente.",
    
        //extra adjustment lol
        "menu-main-title": "Menú de Moito Ice — Xeados, Batidos e Especiais",
        "og-description": "Descobre o noso menú de iogur xeado, batidos artesanais e especiais deliciosos en Santiago de Compostela.",
        "og-title": "Moito Ice Frozen Yogurt e Xeados",
        "meta-description": "Iogur xeado e xeados artesanais no corazón de Santiago de Compostela. Elixe os teus toppings favoritos en Moito Ice.",
        "meta-description-l": "Consulta o aviso legal e a política de privacidade de Moito Ice, incluíndo información sobre o titular do sitio, o tratamento dos datos persoais e o uso de servizos como GitHub Pages e OpenStreetMap.",
        "meta-description-m": "Consulta o menú de Moito Ice en Santiago de Compostela: iogur xeado, xeados artesanais, bubble waffles, batidos, smoothies e toppings para personalizar a túa sobremesa favorita.",
        "logo-alt": "Moito Ice Frozen Yogurt. Ir á páxina de inicio",
        "hero-img": "Un bubble gofre cos toppings de Moito Ice Frozen Yogurt",
        "img-frame-abtUs": "Exterior de la xeadaría Moito Ice en Santiago de Compostela",
        "title-index": "Moito Ice",
        "title-menu": "Menú de Xeados, Batidos e Gofres — Moito Ice",
        "title-legal": "Aviso Legal e Política de Privacidade — Moito Ice",
        "batidoYogur-tab2": "Batido de iogur xeado",
        "2toppingHelado-tab1": "2 Toppings + Xeado",
        "bubbleGofre-tab1": "Bubble Waffle",
        "cono-tab1": "Cono · 1 Topping",
        "alergenos-tab3": "Alérxenos",
        "lacteo-tab3": "Lácteo",
        "gluten-tab3": "Glute",
        "frutosCascara-tab3": "Froitos de casca",
        "pinaColada-tab3": "Piña Colada",
        "smoothies-tab2": "Smoothies",
        "creditos-h2-legal": "Créditos",
        "creditos-p-legal": "Os iconos de alérxenos utilizados neste sitio web proceden do recurso “Allergen Icons Pack”, creado por Guillaume Hamburger (Dn'D) e publicado en Figma Community.",
        "link-p-legal": 'Recurso orixinal: <a target="_blank" rel="noopener noreferrer" href="https://www.figma.com/community/file/984131502697701478/allergen-icons-pack">https://www.figma.com/community/file/984131502697701478/allergen-icons-pack</a>',
    }
};

function setLanguage(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(elem => {
        const value = elem.getAttribute("data-i18n");

        // Traducción de atributos: attr:alt|logo-alt
        if (value.startsWith("attr:")) {
            const [, attrAndKey] = value.split(":");
            const [attr, key] = attrAndKey.split("|");

            const translation = translations[lang]?.[key];
            if (translation !== undefined) {
                elem.setAttribute(attr, translation);
            }
            
        }
        // Traducción de texto normal: data-i18n="menu-link"
        else {
            const translation = translations[lang]?.[value];
            if (translation !== undefined) {
                elem.innerHTML = translation;
            }
        }
    });


}
function changeLang(e){
    localStorage.setItem("lang", e)
    setLanguage(e)
}

const revealSections = document.querySelectorAll(".reveal-section");
if (revealSections.length){
    const revealObserver = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2 }
    );
    revealSections.forEach((sec) => revealObserver.observe(sec));
}
