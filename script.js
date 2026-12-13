const button = document.getElementById("loadBtn");
const restaurantList = document.getElementById("restaurantList");

button.addEventListener("click", loadRestaurants);

async function loadRestaurants() {
  try {
    const response = await fetch("restaurants.json");

    if (!response.ok) {
      throw new Error("Failed to load restaurant data");
    }

    const restaurants = await response.json();
    restaurantList.replaceChildren();

    restaurants.forEach(restaurant => {
      const card = document.createElement("article");
      card.className = "restaurant";

      const name = document.createElement("h2");
      name.textContent = restaurant.name;

      const category = document.createElement("p");
      category.innerHTML = `<strong>Category:</strong> ${restaurant.category}`;

      const location = document.createElement("p");
      location.innerHTML = `<strong>Location:</strong> ${restaurant.location}`;

      card.append(name, category, location);
      restaurantList.appendChild(card);
    });
  } catch (error) {
    restaurantList.textContent = "Unable to load restaurants. Please try again.";
    console.error(error);
  }
}