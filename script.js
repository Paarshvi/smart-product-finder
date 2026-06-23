const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1999,
    category: "Electronics",
    rating: 4.5,
    image: "https://picsum.photos/200/150?random=1"
  },
  {
    id: 2,
    name: "Running Shoes",
    price: 2499,
    category: "Footwear",
    rating: 4.2,
    image: "https://picsum.photos/200/150?random=2"
  },
  {
    id: 3,
    name: "Coffee Mug",
    price: 349,
    category: "Kitchen",
    rating: 4.8,
    image: "https://picsum.photos/200/150?random=3"
  },
  {
    id: 4,
    name: "Yoga Mat",
    price: 899,
    category: "Fitness",
    rating: 4.0,
    image: "https://picsum.photos/200/150?random=4"
  },
  {
    id: 5,
    name: "Desk Lamp",
    price: 749,
    category: "Electronics",
    rating: 4.3,
    image: "https://picsum.photos/200/150?random=5"
  },
  {
    id: 6,
    name: "Water Bottle",
    price: 499,
    category: "Fitness",
    rating: 4.6,
    image: "https://picsum.photos/200/150?random=6"
  },
  {
    id: 7,
    name: "Iphone-17",
    price: 72999,
    category: "Electronics",
    rating: 4.6,
    image: "https://picsum.photos/200/150?random=7"
  },
  {
    id: 8,
    name: "Handbag",
    price: 7199,
    category: "Shopping",
    rating: 4.2,
    image: "https://picsum.photos/200/150?random=8"
  }
];
const container = document.querySelector("#product-list");
console.log(container);


for(let i = 0 ; i<products.length ; i++){
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
    <h3 class="product-name">${products[i].name}</h3>
    <h3 class="price">${products[i].price}</h3>
    <h3 class="category">${products[i].category}</h3>
    <h3 class="rating">${products[i].rating}</h3>
    <img src="${products[i].image}" alt="${products[i].name}"/>
  `;
  container.appendChild(card);
}
