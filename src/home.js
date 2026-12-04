export const createHome = () => {
  // global variables
  const content = document.querySelector("#content");
  const div = document.createElement("div");
  const h1 = document.createElement("h1");
  const text = document.createElement("p");
  const menuBtn = document.createElement("button");
  content.textContent = ""; // clears page content
  h1.textContent = "The Best Tacos in Town.";
  text.textContent = "Open every day, 11 am to 10 pm";
  menuBtn.textContent = "See Menu";
  content.appendChild(div);
  div.appendChild(h1);
  div.appendChild(text);
  div.appendChild(menuBtn);
};
