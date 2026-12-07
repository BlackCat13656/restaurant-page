export const createHome = () => {
  // global variables

  const content = document.querySelector("#content");
  const div = document.createElement("div");
  const h3 = document.createElement("h3");
  const text = document.createElement("p");
  const menuBtn = document.createElement("button");

  content.textContent = ""; // clears page content
  div.classList.add("hero");
  menuBtn.classList.add("menu-btn");
  h3.textContent = "The Best Tacos in Town.";
  text.textContent = "Open every day, 11 am to 10 pm";
  menuBtn.textContent = "See Menu";
  content.appendChild(div);
  div.appendChild(h3);
  div.appendChild(text);
  div.appendChild(menuBtn);
};
