import "./styles.css";
import alBaikLogo from "./Al_Baik_Logo.svg";
import loadHomePage from "./home_page.js";
import loadMenuPage from "./menu_page.js"; 

document.addEventListener("DOMContentLoaded", () => {
    const navBar = document.getElementById("navBar");

    // Check if navBar actually exists to avoid errors
    if (!navBar) return;

    const logo = document.createElement("div");
    logo.id = "logo";
    // Fixed: added 'const' or 'let' to p and h3 to avoid global variable errors
    const p = `<img src="${alBaikLogo}" alt="Restaurant Image" width="50px">`;  
    const h3 = "<h3>Al Baik</h3>";
    logo.innerHTML = p + h3;

    navBar.appendChild(logo);

    const navLinks = document.createElement("div");
    // Change this to class if your CSS uses .navLinks
    navLinks.className = "navLinks"; 
    navLinks.innerHTML = `
        <button id="homeBtn">Home</button>
        <button id="menuBtn">Menu</button>
    `;

    navBar.appendChild(navLinks);

    const main = document.getElementById("mainContent");
    if (!main) return;
    loadHomePage();

    const homeBtn = document.getElementById("homeBtn");
const menuBtn = document.getElementById("menuBtn");

homeBtn.addEventListener("click", () => {
    loadHomePage();
});

menuBtn.addEventListener("click", () => {
    loadMenuPage();
});
});

