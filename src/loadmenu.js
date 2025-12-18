import menuItems from "./menuitems.js";

function createMenuItemLi(itemName, itemDescription, itemPrice) {
  const menuItem = document.createElement("li");
  menuItem.classList.add("menu-item");

  const menuText = document.createElement("div");
  menuText.classList.add("menu-text");

  const menuName = document.createElement("h3");
  menuName.classList.add("menu-name");
  menuName.textContent = itemName;

  const menuDesc = document.createElement("p");
  menuDesc.classList.add("menu-desc");
  menuDesc.textContent = itemDescription;

  const menuPrice = document.createElement("div");
  menuPrice.classList.add("menu-price");
  menuPrice.textContent = `£${itemPrice}`;

  menuText.append(menuName, menuDesc);
  menuItem.append(menuText, menuPrice);

  return menuItem;
}

export default function loadMenu() {
  const mainContent = document.querySelector("#content");

const menuHeader = document.createElement("div");
menuHeader.classList.add('menu-header');

  const h2 = document.createElement("h2");
  h2.classList.add('menu-page-title')
  h2.textContent = "Our Menu";

  const p = document.createElement("p");
  p.textContent = "Our menu is deliberately short and shaped by the seasons. We work with carefully sourced ingredients, favouring producers who value quality and restraint as much as we do. Dough is mixed slowly and fermented for 48 hours, developing depth of flavour and a light, airy crust, and baked in a wood-fired oven at the point it’s ready — not before. The result is pizza that lets each ingredient speak, without unnecessary additions or distractions."
  
  menuHeader.append(h2,p)

  const menuList = document.createElement("ul");
  menuList.classList.add("menu-list");

  menuItems.forEach((item) => {
    menuList.append(
      createMenuItemLi(item.name, item.description, item.price)
    );
  });

  mainContent.append(menuHeader, menuList);
}
