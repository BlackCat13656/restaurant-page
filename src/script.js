import "./style.css";
import { createHome } from "./home.js";

(() => {
  const body = document.querySelector("body");
  const header = document.querySelector("header");
  const logo = document.createElement("h1");
  const title = document.createElement("h1");

  const footer = document.createElement("footer");
  const insideFooter = document.createElement("div");
  const copyrightFooter = document.createElement("div");

  // navbar
  logo.classList.add("logo");
  logo.innerText = "Tacos la Perla";
  header.appendChild(logo);
  title.innerText = "Tacos la Perla";

  // footer
  insideFooter.innerHTML = `<ul>
        <li>Address: 123 Main St, El Paso, TX</li>
        <li>Phone: (915) 555-0123</li>
        <li>Hours: Mon to Sun, 11 am to 10 pm</li>
      </ul>`;
  copyrightFooter.textContent = "Copyright: © 2026 Tacos la Perla";
  footer.appendChild(insideFooter);
  footer.appendChild(copyrightFooter);
  body.appendChild(footer);

  // event listeners
  createHome(); // make and eventlistener
})();
