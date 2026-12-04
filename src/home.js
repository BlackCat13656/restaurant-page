export const createHome = () => {
  const body = document.querySelector("body");
  const content = document.querySelector("#content");
  const div = document.createElement("div");
  const h1 = document.createElement("h1");
  const text = document.createElement("p");
  const menuBtn = document.createElement("button");
  const footer = document.createElement("footer");
  const insideFooter = document.createElement("div");
  const copyrightFooter = document.createElement("div");

  h1.textContent = "The Best Tacos in Town.";
  text.textContent = "Open every day, 11 am to 10 pm";
  menuBtn.textContent = "See Menu";
  insideFooter.innerHTML = `<ul>
        <li>Address: 123 Main St, El Paso, TX</li>
        <li>Phone: (915) 555-0123</li>
        <li>Hours: Mon to Sun, 11 am to 10 pm</li>
      </ul>`;
  copyrightFooter.textContent = "Copyright: © 2026 Tacos la Perla";

  content.appendChild(div);
  div.appendChild(h1);
  div.appendChild(text);
  div.appendChild(menuBtn);
  // div.appendChild(footer);
  footer.appendChild(insideFooter);
  footer.appendChild(copyrightFooter);

  body.appendChild(footer);
};
