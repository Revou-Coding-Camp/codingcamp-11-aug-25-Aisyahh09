function showWelcomeMessage() {
    const name = prompt("Please enter your name:");
    if (name) {
        document.getElementById("welcome-text").textContent =
            ` Hi ${name}, welcome to our shop! We’re glad to have you here.`;
    }
}

// Panggil function pas halaman selesai load
window.onload = showWelcomeMessage;

function initOrderForm() {
    const orderForm = document.getElementById('orderForm');
    const nameInput = document.getElementById('nameInput');
    const itemInput = document.getElementById('itemInput');
    const quantityInput = document.getElementById('quantityInput');
    const paymentInputs = document.querySelectorAll('input[name="paymentMethod"]');

    const displayName = document.getElementById('displayName');
    const displayItem = document.getElementById('displayItem');
    const displayQuantity = document.getElementById('displayQuantity');
    const displayPayment = document.getElementById('displayPayment');

    function handleFormSubmit(e) {
        e.preventDefault();

        // Ambil payment method yang terpilih
        let paymentMethod = '';
        paymentInputs.forEach(input => {
            if (input.checked) {
                paymentMethod = input.value;
            }
        });

        // Tampilkan ke preview
        displayName.textContent = nameInput.value;
        displayItem.textContent = itemInput.value;
        displayQuantity.textContent = quantityInput.value;
        displayPayment.textContent = paymentMethod;

        // Reset form setelah submit
        orderForm.reset();
    }

    orderForm.addEventListener('submit', handleFormSubmit);
}

document.addEventListener('DOMContentLoaded', initOrderForm);
