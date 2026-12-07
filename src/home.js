import { createMenu } from "./menu.js";

export const createHome = () => {
  // global variables

  const content = document.querySelector("#content");
  const div = document.createElement("div");
  const h2 = document.createElement("h2");
  const text = document.createElement("p");
  const menuBtn = document.createElement("button");

  content.textContent = ""; // clears page content
  div.classList.add("hero");
  menuBtn.classList.add("menu-btn");
  h2.textContent = "The Best Tacos in Town.";
  text.textContent = "Open every day, 11 am to 10 pm";
  menuBtn.textContent = "See Menu";
  content.appendChild(div);
  div.appendChild(h2);
  div.appendChild(text);
  div.appendChild(menuBtn);

  menuBtn.addEventListener("click", createMenu);
};
