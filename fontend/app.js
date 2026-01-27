const API_URL = "http://localhost:8000/products";
const list = document.getElementById("productList");
const form = document.getElementById("productForm");

function loadProducts() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            list.innerHTML = "";
            data.forEach(p => {
                const li = document.createElement("li");
                li.innerHTML = `
                    ${p.name} | ${p.quantity} | $${p.price}
                    <button onclick="deleteProduct(${p.id})">X</button>
                `;
                list.appendChild(li);
            });
        });
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const product = {
        name: name.value,
        quantity: quantity.value,
        price: price.value
    };

    fetch(API_URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(product)
    }).then(() => {
        form.reset();
        loadProducts();
    });
});

function deleteProduct(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(loadProducts);
}

loadProducts();
