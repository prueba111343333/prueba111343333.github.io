// ===============================
//       CARRITO CORREGIDO
// ===============================

// Inicializar carrito SOLO UNA VEZ
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Guarda el carrito en localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Hace la animación + agrega al carrito
function addToCartAnim(producto) {
    addToCart(producto);

    const btn = event.target;
    btn.classList.add("added");

    setTimeout(() => {
        btn.classList.remove("added");
    }, 800);
}

// Agregar producto al carrito
function addToCart(producto) {
    cart.push(producto);
    saveCart();
    actualizarContador();
}

// Obtener carrito siempre actualizado
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// Eliminar SOLO un producto (el error estaba acá — NO LO TENÍAS)
function removeFromCart(index) {
    let cart = getCart();
    cart.splice(index, 1);   // Elimina solo el índice indicado
    localStorage.setItem("cart", JSON.stringify(cart));
    actualizarContador();
}

// Vaciar carrito
function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    actualizarContador();
}

// Actualiza el numerito del carrito (si existe en la página)
function actualizarContador() {
    const contador = document.getElementById("cartCount");
    if (!contador) return;

    const cart = getCart();
    contador.textContent = cart.length;
}
