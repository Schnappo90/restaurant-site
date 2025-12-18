//loadhome.js
import pizzaImg from "./images/pizza.png";

// loadHomePage.js
export default function loadHomePage() {
  const content = document.getElementById("content") || document.body;

  // Clear existing page content (but keep header if it's outside #content)
  content.textContent = "";

  function createSellingPoint(svgMarkup, labelText, boxClass) {
  const box = document.createElement("div");
  box.classList.add("box", boxClass);

  const iconWrapper = document.createElement("div");
  iconWrapper.classList.add("box-icon");
  iconWrapper.innerHTML = svgMarkup;

  const label = document.createElement("span");
  label.classList.add("box-label");
  label.textContent = labelText;

  box.append(iconWrapper, label);
  return box;
}

const doughIcon = `
<svg fill="#000000" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M6.33,18.45v8.59c0,.41,.34,.75,.75,.75h15.13c.41,0,.75-.34,.75-.75v-8.6c1.91-.75,3.27-2.6,3.27-4.77,0-2.83-2.3-5.13-5.13-5.13-.56,0-1.13,.1-1.67,.28-1.2-1.87-3.24-3.01-5.49-3.01s-4.09,1.02-5.31,2.75c-3.06-.27-5.56,2.14-5.56,5.11,0,2.17,1.36,4.02,3.27,4.77Zm1.5,7.84v-1.87h13.63v1.87H7.83Zm13.63-7.48v4.11H7.83v-4.11h13.63ZM8.19,10.05c.18,0,.36,.02,.56,.05,0,0,.01,0,.02,0,1.72,.33,2.97,1.83,2.97,3.57,0,.41,.34,.75,.75,.75s.75-.34,.75-.75c0-2.05-1.23-3.85-3.04-4.67,.94-1.07,2.29-1.7,3.74-1.7,1.91,0,3.64,1.07,4.5,2.79,.09,.18,.25,.31,.43,.38,.19,.06,.39,.05,.57-.04,.52-.26,1.09-.4,1.65-.4,2,0,3.63,1.63,3.63,3.63s-1.63,3.63-3.63,3.63H8.19c-2,0-3.63-1.63-3.63-3.63s1.63-3.63,3.63-3.63Z"></path></g></svg>
`;

const ovenIcon = `
<svg fill="#000000" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M26.01,15.24H6c-.41,0-.75,.34-.75,.75,0,4.24,2.47,7.91,6.05,9.66v2.35c0,.41,.34,.75,.75,.75h7.92c.41,0,.75-.34,.75-.75v-2.35c3.57-1.75,6.04-5.41,6.04-9.65,0-.41-.34-.75-.75-.75Zm-6.79,12.01h-6.42v-.99c1.01,.32,2.09,.49,3.21,.49s2.2-.17,3.22-.49v.99Zm-3.22-2c-4.13,0-7.63-2.72-8.82-6.47h14.69c.41,0,.75-.34,.75-.75s-.34-.75-.75-.75H6.85c-.03-.18-.05-.36-.07-.54H25.23c-.38,4.75-4.37,8.51-9.23,8.51Z"></path><path d="M25.55,5.23H14.99v-.13c0-1.02-.83-1.85-1.85-1.85-.41,0-.79,.14-1.1,.37-.31-.23-.69-.37-1.1-.37s-.79,.14-1.1,.37c-.31-.23-.69-.37-1.1-.37s-.79,.14-1.1,.37c-.31-.23-.69-.37-1.1-.37-1.02,0-1.85,.83-1.85,1.85v3.86c0,1.02,.83,1.85,1.85,1.85,.41,0,.79-.14,1.1-.37,.31,.23,.69,.37,1.1,.37s.79-.14,1.1-.37c.31,.23,.69,.37,1.1,.37s.79-.14,1.1-.37c.31,.23,.69,.37,1.1,.37,1.02,0,1.85-.83,1.85-1.85v-.2h10.57c.97,0,1.77-.79,1.77-1.77s-.79-1.77-1.77-1.77ZM6.53,9.32c-.19,0-.35-.16-.35-.35v-3.86c0-.19,.16-.35,.35-.35s.35,.16,.35,.35v3.86c0,.19-.16,.35-.35,.35Zm2.2,0c-.19,0-.35-.16-.35-.35v-3.86c0-.19,.16-.35,.35-.35s.35,.16,.35,.35v3.86c0,.19-.16,.35-.35,.35Zm2.2,0c-.19,0-.35-.16-.35-.35v-3.86c0-.19,.16-.35,.35-.35s.35,.16,.35,.35v3.86c0,.19-.16,.35-.35,.35Zm2.55-.35c0,.19-.16,.35-.35,.35s-.35-.16-.35-.35v-3.86c0-.19,.16-.35,.35-.35s.35,.16,.35,.35v3.86Zm12.07-1.7H14.99v-.53h10.57c.15,0,.27,.12,.27,.27s-.12,.27-.27,.27Z"></path></g></svg>
`;

const seasonalIcon = `
<svg fill="#000000" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" id="Layer_1" data-name="Layer 1"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M6.97,30.75H25.03c.41,0,.75-.34,.75-.75V3.89c0-.41-.34-.75-.75-.75h-2.56v-1.14c0-.41-.34-.75-.75-.75s-.75,.34-.75,.75v1.14h-4.22v-1.14c0-.41-.34-.75-.75-.75s-.75,.34-.75,.75v1.14h-4.22v-1.14c0-.41-.34-.75-.75-.75s-.75,.34-.75,.75v1.14h-2.56c-.41,0-.75,.34-.75,.75V30c0,.41,.34,.75,.75,.75Zm.75-26.11h1.81v1.14c0,.41,.34,.75,.75,.75s.75-.34,.75-.75v-1.14h4.22v1.14c0,.41,.34,.75,.75,.75s.75-.34,.75-.75v-1.14h4.22v1.14c0,.41,.34,.75,.75,.75s.75-.34,.75-.75v-1.14h1.81V29.25H7.72V4.64Z"></path><path d="M16.86,9.66h-6.57c-.41,0-.75,.34-.75,.75s.34,.75,.75,.75h6.57c.41,0,.75-.34,.75-.75s-.34-.75-.75-.75Z"></path><path d="M16.86,16.19h-6.57c-.41,0-.75,.34-.75,.75s.34,.75,.75,.75h6.57c.41,0,.75-.34,.75-.75s-.34-.75-.75-.75Z"></path><path d="M16.86,22.73h-6.57c-.41,0-.75,.34-.75,.75s.34,.75,.75,.75h6.57c.41,0,.75-.34,.75-.75s-.34-.75-.75-.75Z"></path><path d="M10.28,14.27h3.61c.41,0,.75-.34,.75-.75s-.34-.75-.75-.75h-3.61c-.41,0-.75,.34-.75,.75s.34,.75,.75,.75Z"></path><path d="M10.28,21h3.61c.41,0,.75-.34,.75-.75s-.34-.75-.75-.75h-3.61c-.41,0-.75,.34-.75,.75s.34,.75,.75,.75Z"></path><path d="M13.89,25.79h-3.61c-.41,0-.75,.34-.75,.75s.34,.75,.75,.75h3.61c.41,0,.75-.34,.75-.75s-.34-.75-.75-.75Z"></path></g></svg>
`;



  // ----- MAIN -----
  const main = document.createElement("main");

  // Hero section
  const heroSection = document.createElement("div");
  heroSection.classList.add("hero-section");

  const heroLeft = document.createElement("div");
  heroLeft.classList.add("hero-left");

  const h2 = document.createElement("h2");
  h2.textContent = "Vespa Nera";

  const h3 = document.createElement("h3");
  h3.textContent = "Traditionally Crafted.";

  const p1 = document.createElement("p");
  p1.textContent =
    "Vespa Nera began as a small wood-fired pizza truck on the streets of Oxford, built around a simple idea: do Neapolitan pizza properly, or don't do it at all.";

  const p2 = document.createElement("p");
  p2.textContent =
    "What began with a wood-fired oven and a short menu has grown into a permanent home, but the appreach hasn't changed.";

  const ctaButtons = document.createElement("div");
  ctaButtons.classList.add("cta-buttons");

  const menuBtn = document.createElement("button");
  menuBtn.classList.add("cta-btn", "menu-btn");
  menuBtn.textContent = "View the menu";

  const storyBtn = document.createElement("button");
  storyBtn.classList.add("cta-btn", "story-btn");
  storyBtn.textContent = "Our story →";

  ctaButtons.append(menuBtn, storyBtn);
  heroLeft.append(h2, h3, p1, p2, ctaButtons);

  const heroRight = document.createElement("div");
  heroRight.classList.add("hero-right");

  const heroImg = document.createElement("img");
  heroImg.classList.add("hero-image");
  heroImg.src = pizzaImg;
  heroImg.alt = "pizza coming out of a wood-fired oven";

  heroRight.appendChild(heroImg);
  heroSection.append(heroLeft, heroRight);

  // Selling points
  const sellingPoints = document.createElement("div");
  sellingPoints.classList.add("selling-points");

const box1 = createSellingPoint(
  doughIcon,
  "Time-fermented dough",
  "box-1"
);

const box2 = createSellingPoint(
  ovenIcon,
  "Wood-fired oven",
  "box-2"
);

const box3 = createSellingPoint(
  seasonalIcon,
  "Short, seasonal menu",
  "box-3"
);

sellingPoints.append(box1, box2, box3);


  sellingPoints.append(box1, box2, box3);

  // Menu + Contact section
  const menuContact = document.createElement("section");
  menuContact.classList.add("menu-contact");

  // Menu preview
  const menuPreview = document.createElement("section");
  menuPreview.classList.add("menu-preview");

  const menuTitle = document.createElement("h2");
  menuTitle.textContent = "The Menu";

  const menuList = document.createElement("ul");
  menuList.classList.add("menu-list");

  const items = [
    {
      name: "Marinara",
      desc: "San Marzano tomato, garlic, oregano, olive oil.",
      price: 8,
    },
    {
      name: "Nduja",
      desc: "Tomato, fior di latte, Calabrian nduja, chilli honey.",
      price: 13,
    },
    {
      name: "Quattro Formaggi",
      desc: "Fior di latte, gorgonzola, pecorino, provolone.",
      price: 14,
    },
  ];

  items.forEach((item) => {
    const li = document.createElement("li");
    li.classList.add("menu-item");

    const menuText = document.createElement("div");
    menuText.classList.add("menu-text");

    const name = document.createElement("h3");
    name.classList.add("menu-name");
    name.textContent = item.name;

    const desc = document.createElement("p");
    desc.classList.add("menu-desc");
    desc.textContent = item.desc;

    menuText.append(name, desc);

    const price = document.createElement("div");
    price.classList.add("menu-price");
    price.textContent = `£${item.price}`;

    li.append(menuText, price);
    menuList.appendChild(li);
  });

  const menuLink = document.createElement("a");
  menuLink.classList.add("menu-link");
  menuLink.href = "#";
  menuLink.textContent = "See the full menu →";

  menuPreview.append(menuTitle, menuList, menuLink);

  // Contact
const contact = document.createElement("section");
contact.classList.add("contact");

const contactTitle = document.createElement("h2");
contactTitle.textContent = "Contact";

// Wrapper for the two columns
const contactGrid = document.createElement("div");
contactGrid.classList.add("contact-grid");

// -------- Address / details column --------
const contactDetails = document.createElement("div");
contactDetails.classList.add("contact-details");

const venueName = document.createElement("strong");
venueName.textContent = "Vespa Nera";

const br = () => document.createElement("br");

const phoneLink = document.createElement("a");
phoneLink.href = "tel:01865123456";
phoneLink.textContent = "01865 123456";

const emailLink = document.createElement("a");
emailLink.href = "mailto:hello@vespanera.co.uk";
emailLink.textContent = "hello@vespanera.co.uk";

contactDetails.append(
  venueName,
  br(),
  document.createTextNode("42 Little Clarendon Street"),
  br(),
  document.createTextNode("Oxford"),
  br(),
  document.createTextNode("OX1 2HF"),
  br(),
  document.createTextNode("United Kingdom"),
  br(),
  br(),
  document.createTextNode("Phone: "),
  phoneLink,
  br(),
  document.createTextNode("Email: "),
  emailLink
);

// -------- Opening hours column --------
const openingHours = document.createElement("div");
openingHours.classList.add("opening-hours");

const hoursTitle = document.createElement("strong");
hoursTitle.textContent = "Opening hours";

openingHours.append(
  hoursTitle,
  br(),
  document.createTextNode("Tuesday – Sunday"),
  br(),
  document.createTextNode("12:00 – 15:00"),
  br(),
  document.createTextNode("17:30 – 22:00"),
  br(),
  document.createTextNode("Closed Mondays")
);

// Assemble grid
contactGrid.append(contactDetails, openingHours);
contact.append(contactTitle, contactGrid);

// Append to menu-contact
menuContact.append(menuPreview, contact);


  // Assemble main
  main.append(heroSection, sellingPoints, menuContact);

  // ----- FOOTER -----
  const footer = document.createElement("footer");

  const links = document.createElement("div");
  links.classList.add("links");

  const homeLink = document.createElement("a");
  homeLink.href = "";
  homeLink.textContent = "Home";

  const menuNavLink = document.createElement("a");
  menuNavLink.href = "";
  menuNavLink.textContent = "Menu";

  const aboutLink = document.createElement("a");
  aboutLink.href = "";
  aboutLink.textContent = "About";

  links.append(homeLink, menuNavLink, aboutLink);
  footer.appendChild(links);

  // Render to page
  content.append(main, footer);

  // Optional: return references if you want to hook up events
  return { menuBtn, storyBtn, menuLink, homeLink, menuNavLink, aboutLink };
}
