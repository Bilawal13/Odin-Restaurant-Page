export default function loadHomePage() {
    const main = document.querySelector("#mainContent");
    // Clear previous content so they don't stack
    main.innerHTML = ""; 

    const homePage = document.createElement("div");
    homePage.id = "homePage";
    
    // Using a template literal is much cleaner than h1 + p + h2...
    homePage.innerHTML = `
        <h1>Welcome to Al Baik!</h1>
        <p>We are delighted to have you here! ...</p>
        <h2>Our Specialties</h2>
        <ul>
            <li>Our signature fried chicken</li>
            <li>Flavorful sides</li>
            <li>Refreshing beverages</li>
        </ul>
        <p>Thank you for choosing Al-Baik!</p>
    `;

    main.appendChild(homePage);
}