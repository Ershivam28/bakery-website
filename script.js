
let cart = [];

function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
    alert(name + " added to cart!");
}

function updateCart() {
    let count = 0;
    let total = 0;

    cart.forEach(item => {
        count += item.quantity;
        total += item.price * item.quantity;
    });

    document.getElementById("cart-count").innerText = count;
    document.getElementById("cart-total").innerText =
        "Total: ₹" + total;

    let cartHTML = "";

    if (cart.length === 0) {
        cartHTML = "Your cart is empty.";
    } else {
        cart.forEach((item, index) => {
            cartHTML += `
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <strong>${item.name}</strong><br>
                        ₹${item.price} × ${item.quantity}
                    </div>
                    <div>
                        <button class="btn btn-sm btn-outline-secondary"
                            onclick="changeQuantity(${index}, -1)">−</button>
                        <button class="btn btn-sm btn-outline-secondary"
                            onclick="changeQuantity(${index}, 1)">+</button>
                        <button class="btn btn-sm btn-danger"
                            onclick="removeItem(${index})">×</button>
                    </div>
                </div>
            `;
        });
    }

    document.getElementById("cart-items").innerHTML = cartHTML;
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    updateCart();

    const modal = new bootstrap.Modal(
        document.getElementById("cartModal")
    );

    modal.show();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with Sweet Crumbs!");

    cart = [];
    updateCart();

    bootstrap.Modal.getInstance(
        document.getElementById("cartModal")
    ).hide();
}
