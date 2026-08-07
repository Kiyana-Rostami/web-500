const container = document.getElementById("women-container");

fetch("https://6a21d606b1d0aaf32b500100.mockapi.io/women")
    .then(res => res.json())
    .then(products => {

        const images = [
            "../images/women/d1.avif",
            "../images/women/d2.avif",
            "../images/women/t1.avif",
            "../images/women/t2.avif",
            "../images/women/t4.avif",
            "../images/women/t5.avif",
            "../images/women/d3.avif",
            "../images/women/e1.avif",
            "../images/women/e4.avif",
            "../images/women/e2.avif",
            "../images/women/s1.avif",
            "../images/women/s2.avif"
        ];

        products.forEach((item, index) => {

            const card = document.createElement("div");
            card.classList.add("product-card");

            card.dataset.color = item.color;
            card.dataset.category = item.category;

            card.innerHTML = `
                <img src="${images[index]}" alt="${item.name}">
                <span class="fav-icon ${item.isFav ? 'active' : ''}">♡</span>
                <h3>${item.name}</h3>
                <p>$${item.price}</p>
                <button class="add-cart">Add to Cart</button>
            `;

            // Fav
            const favBtn = card.querySelector(".fav-icon");

            favBtn.addEventListener("click", () => {
                const newFav = !favBtn.classList.contains("active");

                fetch(`https://6a21d606b1d0aaf32b500100.mockapi.io/women/${item.id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ ...item, isFav: newFav })
                })
                    .then(res => res.json())
                    .then(updated => {
                        favBtn.classList.toggle("active", updated.isFav);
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


// ===== CATEGORY FILTER =====
const categoryBtns = document.querySelectorAll(".filter-category");

categoryBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const cat = btn.dataset.category;

        categoryBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        document.querySelectorAll(".product-card").forEach(card => {
            if (cat === "all" || card.dataset.category === cat) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// ===== COLOR FILTER =====
const colorDots = document.querySelectorAll(".color-dot");

colorDots.forEach(dot => {
    dot.addEventListener("click", () => {
        const selectedColor = dot.dataset.color;

        if (dot.classList.contains("active")) {
            dot.classList.remove("active");
            document.querySelectorAll(".product-card").forEach(card => {
                card.style.display = "block";
            });
            return;
        }

        colorDots.forEach(d => d.classList.remove("active"));
        dot.classList.add("active");

        document.querySelectorAll(".product-card").forEach(card => {
            if (card.dataset.color === selectedColor) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});