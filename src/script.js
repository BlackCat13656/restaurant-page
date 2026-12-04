import "./style.css";
import { createHome } from "./home.js";

(() => {
  const body = document.querySelector("body");
  const header = document.querySelector("header");
  const logo = document.createElement("h1");
  const title = document.createElement("h1");

  logo.classList.add("logo");
  logo.innerText = "Tacos la Perla";
  header.appendChild(logo);
  title.innerText = "Tacos la Perla";

  createHome();
})();
