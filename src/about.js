export const createAbout = () => {
  const content = document.querySelector("#content");
  const div = document.createElement("div");
  const h2Story = document.createElement("h2");
  const h2Chef = document.createElement("h2");
  const h2Food = document.createElement("h2");
  const textStory = document.createElement("p");
  const textChef = document.createElement("p");
  const textFood = document.createElement("p");

  content.textContent = "";

  div.classList.add("hero", "about-text");
  content.appendChild(div);

  h2Story.textContent = "Our Story";

  textStory.textContent =
    "Tacos la Perla opened in 2012 on a small corner in El Paso. Maria Lopez started it with her husband and two sons. She grew up in Chihuahua, and her grandmother taught her to cook. She wanted to share those same recipes with her new city. At first, the restaurant had only four tables. Today, many families come every week, and some of our first guests still sit at the same table.";

  h2Food.textContent = "Our Food";

  textFood.textContent =
    "We make our tortillas fresh every morning. Our meat cooks slowly for many hours. We buy our peppers and vegetables from farms near El Paso.";

  h2Chef.textContent = "Meet the Chef";

  textChef.textContent =
    "Chef Carlos Ramirez has cooked for more than 20 years. He learned in his uncle's kitchen when he was a teenager. He loves to mix old family recipes with new ideas. His favorite dish is our slow-cooked birria taco. He says the secret is time and love.";

  div.appendChild(h2Story);
  div.appendChild(textStory);
  div.appendChild(h2Food);
  div.appendChild(textFood);
  div.appendChild(h2Chef);
  div.appendChild(textChef);
};
