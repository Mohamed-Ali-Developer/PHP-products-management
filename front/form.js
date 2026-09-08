const form = document.getElementById("product-form");

const productId = document.getElementById("product-id");
const nameInput = document.getElementById("name");
const descriptionInput = document.getElementById("description");
const priceInput = document.getElementById("price");

const id = new URLSearchParams(window.location.search).get("id");

async function loadProduct() {
    try {
        const response = await fetch(`../back/get.php?id=${id}`);

        if (!response.ok) {
            throw new Error("Failed to fetch product");
        }

        const product = await response.json();

        if (!product) {
            alert("Product not found");
            return window.location.href = "index.html";
        }

        productId.value = product.id;
        nameInput.value = product.name;
        descriptionInput.value = product.description;
        priceInput.value = product.price;

        document.querySelector(".form-container h1").textContent = "Edit Product";

    } catch (error) {
        console.error(error);
        alert("Failed to load product");
    }
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData();

    formData.append("name", nameInput.value.trim());
    formData.append("description", descriptionInput.value.trim());
    formData.append("price", priceInput.value);
    if (id) { formData.append("id", id); }
    const url = id
        ? "../back/update.php"
        : "../back/add.php";

    try {
        const response = await fetch(url, {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("Request failed");
        }

        window.location.href = "index.html";

    } catch (error) {
        console.error(error);
        alert("Something went wrong");
    }
});

if (id) {
    loadProduct();
}