export const createAbout = () => {
  const content = document.querySelector("#content");
  const div = document.createElement("div");
  const h3Story = document.createElement("h3");
  const h3Chef = document.createElement("h3");
  const textStory = document.createElement("p");
  const textChef = document.createElement("p");

  content.textContent = "";

  div.classList.add("hero");
  content.appendChild(div);

  h3Story.textContent = "Our Story";

  textStory.textContent =
    "Tacos la Perla opened in 2012 on a small corner in El Paso. Maria Lopez started it with her husband and two sons. She grew up in Chihuahua, and her grandmother taught her to cook. She wanted to share those same recipes with her new city. At first, the restaurant had only four tables. Today, many families come every week, and some of our first guests still sit at the same table.";

  h3Chef.textContent = "Meet our Chef";

  textChef.textContent =
    "Chef Carlos Ramirez has cooked for more than 20 years. He learned in his uncle's kitchen when he was a teenager. He loves to mix old family recipes with new ideas. His favorite dish is our slow-cooked birria taco. He says the secret is time and love.";

  div.appendChild(h3Story);
  div.appendChild(textStory);
  div.appendChild(h3Chef);
  div.appendChild(textChef);
};
