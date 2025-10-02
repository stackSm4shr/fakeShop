import { addTocard } from "./storage.js";

export async function displayProducts(products) {
  const container = document.getElementById("product-cards");
  container.textContent = ""; // reset content

  for (const product of products) {
    // card wrapper
    const card = document.createElement("div");
    card.className =
      "bg-white rounded-2xl shadow-md overflow-hidden flex flex-col p-4 transition hover:shadow-lg hover:scale-[1.02]";

    // product image
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.title;
    img.className = "h-48 w-full object-contain mb-4";
    card.appendChild(img);

    // title
    const title = document.createElement("h3");
    title.textContent = product.title;
    title.className = "font-semibold text-lg mb-2 line-clamp-2";
    card.appendChild(title);

    // price
    const price = document.createElement("p");
    price.textContent = `$${product.price}`;
    price.className = "text-green-600 font-bold mb-2";
    card.appendChild(price);

    // description
    const description = document.createElement("p");
    description.textContent = product.description;
    description.className = "text-gray-600 text-sm line-clamp-3";
    card.appendChild(description);

    // add button for add to card
    const cartButon = document.createElement("button");
    cartButon.textContent = "add to Cart";
    card.append(cartButon);

    //event listener for button add to card
    cartButon.addEventListener("click", () => {
      const cartProduct = {
        title: product.title,
        price: product.price,
        image: product.image,
        description: product.description,
      };
      addTocard(cartProduct);
    });

    // add card to container
    container.appendChild(card);
  }
}
