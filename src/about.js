export const createAbout = () => {
  const content = document.querySelector("#content");
  const div = document.createElement("div");
  const h3 = document.createElement("h3");
  const text = document.createElement("p");

  content.textContent = "";

  div.classList.add("hero");
  content.appendChild(div);

  div.textContent = "ABOUT TAB TEST";
};
