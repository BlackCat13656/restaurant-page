export const createMenu = () => {
  const content = document.querySelector("#content");
  const div = document.createElement("div");
  const h2 = document.createElement("h2");
  const menu = document.createElement("div");

  content.textContent = "";

  div.classList.add("hero");
  menu.classList.add("menu");
  h2.textContent = "Menu";

  menu.innerHTML = `<h4>Tacos (4 per order)</h4>
    <ul>
      <li>Birria: <span>$9</span></li>
      <li>Carne Asada: <span>$8</span></li>
      <li>Al Pastor: <span>$8</span></li>
      <li>Carnitas: <span>$8</span></li>
      <li>Grilled Veggie: <span>$7</span></li>
    </ul>
    <h4>Drinks</h4>
    <ul>
      <li>Horchata: <span>$3</span></li>
      <li>Jamaica (hibiscus tea): <span>$3</span></li>
      <li>Mexican Soda: <span>$3</span></li>
      <li>Agua Fresca: <span>$3</span></li>
    </ul>
    <h4>Dessert</h4>
    <ul>
      <li>Churros: <span>$5</span></li>
      <li>Flan: <span>$5</span></li>
    </ul>`;

  content.appendChild(div);
  div.appendChild(h2);
  div.appendChild(menu);
};
