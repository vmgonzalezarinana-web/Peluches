// ELEMENTOS DEL MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// ABRIR Y CERRAR MENU
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// CERRAR MENU AL SELECCIONAR UNA OPCION
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});


// FILTRAR PRODUCTOS
const filterButtons = document.querySelectorAll(".filter-btn");
const categoryCards = document.querySelectorAll(".category-card");
const products = document.querySelectorAll(".product-card");

function filterProducts(category) {

    products.forEach(product => {

        if (category === "todos" ||
            product.dataset.category === category) {

            product.classList.remove("hidden");

        } else {

            product.classList.add("hidden");
        }
    });

    filterButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter === category
        );
    });
}

// BOTONES DE FILTRO
filterButtons.forEach(button => {

    button.addEventListener("click", () => {
        filterProducts(button.dataset.filter);
    });

});

// FILTRAR DESDE LAS CATEGORIAS
categoryCards.forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.filter;

        filterProducts(category);

        document.getElementById("productos").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// CARRITO DE COMPRAS
let cart = [];

const cartButton = document.getElementById("cartButton");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");


// AGREGAR PRODUCTOS AL CARRITO
const addButtons = document.querySelectorAll(".add-button");

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        cart.push({
            name: name,
            price: price
        });

        updateCart();

        alert("¡" + name + " agregado al carrito! 🧸");

    });

});


// ACTUALIZAR CARRITO
function updateCart() {

    cartCount.textContent = cart.length;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Tu carrito está vacío 🧸</p>';

    }

    let total = 0;

    cart.forEach((product, index) => {

        total += product.price;

        const item = document.createElement("div");

        item.classList.add("cart-item");

        const info = document.createElement("div");

        const name = document.createElement("h4");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = "$" + product.price + " MXN";

        info.appendChild(name);
        info.appendChild(price);

        const removeButton = document.createElement("button");

        removeButton.classList.add("remove-button");
        removeButton.textContent = "Eliminar";

        removeButton.addEventListener("click", () => {

            removeProduct(index);

        });

        item.appendChild(info);
        item.appendChild(removeButton);

        cartItems.appendChild(item);

    });

    cartTotal.textContent =
        "$" + total.toLocaleString("es-MX") + " MXN";

}


// ELIMINAR PRODUCTO
function removeProduct(index) {

    cart.splice(index, 1);

    updateCart();

}


// ABRIR CARRITO
cartButton.addEventListener("click", () => {

    cartModal.classList.add("show");

});


// CERRAR CARRITO
closeCart.addEventListener("click", () => {

    cartModal.classList.remove("show");

});


// CERRAR AL HACER CLIC FUERA DEL CARRITO
cartModal.addEventListener("click", (event) => {

    if (event.target === cartModal) {

        cartModal.classList.remove("show");

    }

});


// FINALIZAR COMPRA
const checkoutButton = document.getElementById("checkoutButton");

checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Tu carrito está vacío. ¡Agrega un osito primero! 🧸");

        return;

    }

    const total = cart.reduce((sum, product) => {
        return sum + product.price;
    }, 0);

    alert(
        "¡Gracias por tu compra! 💗\n\n" +
        "Productos: " + cart.length + "\n" +
        "Total: $" + total.toLocaleString("es-MX") + " MXN\n\n" +
        "Esta es una demostración de tienda."
    );

    cart = [];

    updateCart();

    cartModal.classList.remove("show");

});


// FORMULARIO DE CONTACTO
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("contactName").value;

    alert(
        "¡Gracias por escribirnos, " + name + "! 💌\n\n" +
        "Tu mensaje fue registrado en esta demostración."
    );

    contactForm.reset();

});


// INICIALIZAR CARRITO
updateCart();