
const container = document.getElementById("bags-container");

fetch("https://6a21d606b1d0aaf32b500100.mockapi.io/products")
  .then(res => res.json())
  .then(products => {

    const images = [
      "../images/bag1.webp",
      "../images/bag2.webp",
      "../images/bag3.webp",
      "../images/bag4.webp",
      "../images/bag5.webp",
      "../images/bag6.webp",
      "../images/bag7.webp",
      "../images/bag8.avif",
      "../images/blue1.avif",
      "../images/blue2.avif",
      "../images/blue3.avif",
      "../images/blue4.avif",
      "../images/pink1.avif",
      "../images/pink2.avif",
      "../images/s1.webp",
      "../images/s2.webp"
    ];

    products.forEach((item, index) => {

      const card = document.createElement("div");
      card.classList.add("product-card");
      card.dataset.color = item.color.toLowerCase();

      card.innerHTML = `
        <img src="${images[index]}" alt="${item.name}">
        <span class="fav-icon ${item.isFav ? 'active' : ''}">♡</span>
        <h3>${item.name}</h3>
        <p>$${item.price}</p>
        <button class="add-cart">Add to Cart</button>
      `;

      //  Fav
      const favBtn = card.querySelector(".fav-icon");

      favBtn.addEventListener("click", () => {
        const newFav = !item.isFav;

        fetch(`https://6a21d606b1d0aaf32b500100.mockapi.io/products/${item.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isFav: newFav })
        })
          .then(() => {
            favBtn.classList.toggle("active");
            item.isFav = newFav;
          });
      });

      //  Add to Cart
      const addBtn = card.querySelector(".add-cart");

      addBtn.addEventListener("click", () => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push({
          id: item.id,
          name: item.name,
          price: item.price,
          image: images[index],
          count: 1
        });

        localStorage.setItem("cart", JSON.stringify(cart));
      });

      container.appendChild(card);
    });
  });


// filters
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const color = btn.dataset.color;

    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".product-card").forEach(card => {
      if (color === "all" || card.dataset.color === color) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});