const productsBody = document.getElementById("products-body");

async function getProducts() {

    try {
        const response = await fetch("../back/get.php");

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const products = await response.json();

        productsBody.innerHTML = "";

        if (products.length === 0) {
            productsBody.innerHTML = `
                <tr>
                    <td colspan="5">No products found</td>
                </tr>
            `;
            return;
        }

        products.forEach(product => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>${product.description || "No description"}</td>
                <td>$${product.price}</td>

                <td>
                    <div class="actions">
                        <button class="edit" data-id="${product.id}">
                            Edit
                        </button>

                        <button class="delete" data-id="${product.id}">
                            Delete
                        </button>
                    </div>
                </td>
            `;

            productsBody.appendChild(row);
        });

    } catch (error) {

        console.error(error);

        productsBody.innerHTML = `
            <tr>
                <td colspan="5">Failed to load products</td>
            </tr>
        `;
    }
}

async function deleteProduct(id) {

    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }

    try {

        const response = await fetch(`../back/delete.php?id=${id}`);

        if (!response.ok) {
            throw new Error("Failed to delete product");
        }

        getProducts();

    } catch (error) {
        console.error(error);
        alert("Failed to delete product");
    }
}

function editProduct(id) {
    window.location.href = `form.html?id=${id}`;
}

productsBody.addEventListener("click", event => {

    const button = event.target;
    if (button.classList.contains("edit")) {
        editProduct(button.dataset.id);
    }
    if (button.classList.contains("delete")) {
        deleteProduct(button.dataset.id);
    }
});

getProducts();