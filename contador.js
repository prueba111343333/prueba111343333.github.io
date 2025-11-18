function actualizarContador() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const countElement = document.getElementById("cartCount");
    if (countElement) countElement.textContent = cart.length;
}

actualizarContador();
