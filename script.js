// Get elements from the HTML
let orderForm = document.getElementById("orderForm");
let foodItem = document.getElementById("foodItem");
let quantity = document.getElementById("quantity");
let totalAmount = document.getElementById("totalAmount");

// Calculate the total price
function calculateTotal() {
    let price = Number(foodItem.value);
    let qty = Number(quantity.value);

    let total = price * qty;

    totalAmount.value = "UGX " + total.toLocaleString("en-UG");
}

// Calculate when the customer selects food
if (foodItem && quantity && totalAmount) {
    foodItem.addEventListener("change", calculateTotal);
    quantity.addEventListener("input", calculateTotal);
}

// Process the order
if (orderForm) {
    orderForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("customerName").value.trim();
        let phone = document.getElementById("phoneNumber").value.trim();
        let food = foodItem.options[foodItem.selectedIndex].text;
        let qty = Number(quantity.value);
        let price = Number(foodItem.value);

        let payment = document.getElementById("paymentMethod").value;
        let delivery = document.getElementById("delivery").value;

        if (name === "" || phone === "" ||
            price <= 0 || !Number.isInteger(qty) || qty < 1) {
            alert("Please fill in all the required information.");
            return;
        }

        let total = price * qty;

        let confirmation = document.getElementById("orderConfirmation");

        confirmation.style.display = "block";

        // Display the order confirmation
        confirmation.textContent =
            "ORDER SUCCESSFULLY PLACED! " +
            "Customer: " + name +
            " | Phone: " + phone +
            " | Food: " + food +
            " | Quantity: " + qty +
            " | Total: UGX " + total.toLocaleString("en-UG") +
            " | Payment: " + payment +
            " | Collection: " + delivery;

        orderForm.reset();
        totalAmount.value = "UGX 0";

        confirmation.scrollIntoView({behavior: "smooth"});
    });
}