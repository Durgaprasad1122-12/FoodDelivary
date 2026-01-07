let totalAmount = 0;
let cartList = document.getElementById("cartList");
let total = document.getElementById("total");

function addToCart(item, price) {
    let li = document.createElement("li");
    li.textContent = item + " - ₹" + price;
    cartList.appendChild(li);

    totalAmount += price;
    total.textContent = totalAmount;
}

function placeOrder() {
    let name = document.getElementById("name").value;
    let message = document.getElementById("message");

    if (name === "") {
        message.style.color = "red";
        message.textContent = "Please enter your name!";
        return;
    }

    if (totalAmount === 0) {
        message.style.color = "red";
        message.textContent = "Cart is empty!";
        return;
    }

    message.style.color = "green";
    message.textContent = "Order placed successfully! Thank you, " + name;

    // Reset cart
    cartList.innerHTML = "";
    totalAmount = 0;
    total.textContent = "0";
    document.getElementById("name").value = "";
}
