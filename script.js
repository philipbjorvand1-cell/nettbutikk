let cart = [];
const cartItemsEl = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");
const cartCountEl = document.getElementById("cart-count");
const cartBox = document.getElementById("cart");

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}

function updateCart() {
    cartItemsEl.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        const li = document.createElement("li");
        li.textContent = `${item.name} - ${item.price} kr`;
        cartItemsEl.appendChild(li);
    });

    totalPriceEl.textContent = total;
    cartCountEl.textContent = cart.length;
}

document.getElementById("cart-icon").addEventListener("click", () => {
    cartBox.classList.toggle("hidden");
});

document.getElementById("checkout-btn").addEventListener("click", () => {
    alert("Betalingsløsning kommer senere (Vipps, Stripe, Klarna).");
});
