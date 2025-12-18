//index.js
import "./styles.css";
import loadHomePage from "./loadhome.js";
import loadMenuPage from "./loadmenu.js";
import loadAboutPage from "./loadabout.js"

const content = document.getElementById("content");
const navSection = document.querySelector('nav');
const navButtons = document.querySelectorAll('nav button');
let currentPage;

currentPage = loadHomePage();

function clearContent() {
    content.textContent = '';
}

if(currentPage?.menuBtn) {
    currentPage.menuBtn.addEventListener('click', () => {
        clearContent();
        loadMenuPage();
        setActiveNav('menu')
    })
}

navButtons.forEach(button => {
    button.addEventListener('click', () => {
        let activeLink = navSection.querySelector('button.active');
        if(activeLink) {
            activeLink.classList.remove('active');
        }
        button.classList.add('active')
    })
})


function setActiveNav(targetClass) {
  navButtons.forEach(btn => btn.classList.remove("active"));
  const activeBtn = document.querySelector(`nav .${targetClass}`);
  if (activeBtn) activeBtn.classList.add("active");
}

navButtons.forEach(button => {
    button.addEventListener('click', () => {
        clearContent();

        if(button.classList.contains('home')) {
            currentPage = loadHomePage();
            setActiveNav('home')
        }

        if(button.classList.contains('menu')) {
            currentPage = loadMenuPage();
            setActiveNav('menu')
        }
        if(button.classList.contains('about')) {
            currentPage = loadAboutPage();
            setActiveNav('about')
        }
    })
})