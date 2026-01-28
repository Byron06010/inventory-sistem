const API_URL = "http://localhost:8000/products";
const list = document.getElementById("productList");
const form = document.getElementById("productForm");

// Cargar productos
function loadProducts() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            list.innerHTML = "";
            data.forEach(p => {
                const li = document.createElement("li");
                li.innerHTML = `
                    ${p.name} | ${p.quantity} | $${p.price.toFixed(2)}
                    <button onclick="deleteProduct(${p.id})">X</button>
                `;
                list.appendChild(li);
            });
        });
}

// Enviar formulario para crear producto
form.addEventListener("submit", e => {
    e.preventDefault();

    // Obtener valores del formulario
    const name = document.getElementById("name").value;
    const quantity = parseInt(document.getElementById("quantity").value);
    const price = parseFloat(document.getElementById("price").value);

    const product = { name, quantity, price };

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
    }).then(() => {
        form.reset();
        loadProducts();
    });
});

// Eliminar producto
function deleteProduct(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(loadProducts);
}

// Inicializar lista
loadProducts();
