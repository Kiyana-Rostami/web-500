const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const color = btn.dataset.color;


        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");


        document.getElementById("bags-container").forEach(card => {
            if (color === "all" || card.dataset.color === color) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});


const card = document.createElement("div");
card.classList.add("bags-container");
card.dataset.color = item.color;