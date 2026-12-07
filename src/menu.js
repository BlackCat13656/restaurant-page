export const createMenu = () => {
  const content = document.querySelector("#content");
  const div = document.createElement("div");
  const h3 = document.createElement("h3");
  const text = document.createElement("p");

  content.textContent = "";

  div.classList.add("hero");
  content.appendChild(div);

  h3.textContent = "Menu";
  div.appendChild(h3);
};

// Tacos (2 per order)

// Birria: $9
// Carne Asada: $8
// Al Pastor: $8
// Carnitas: $8
// Grilled Veggie: $7

// Especiales

// Quesadilla with Chicken: $10
// Burrito Grande: $11
// Nachos Perla: $9
// Enchiladas Verdes: $12

// Sides

// Rice and Beans: $4
// Chips and Salsa: $3
// Guacamole: $5
// Elote (corn on the cob): $4

// Drinks

// Horchata: $3
// Jamaica (hibiscus tea): $3
// Mexican Soda: $3
// Agua Fresca: $3

// Dessert

// Churros: $5
// Flan: $5
