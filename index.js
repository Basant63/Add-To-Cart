let cart = document.getElementById('my-cart');
let buttons = document.querySelectorAll('.shop');

buttons.forEach(button => {
    button.addEventListener("click", () => {
        // Disable button and update UI
        showToast("Item added to cart!", "success");

        button.disabled = true;
        button.innerText = "Added";
        button.style.color = "white";

        // Get product info
        let product = button.closest('.product');
        let img = product.querySelector('.productImg').getAttribute('src');
        let name = product.querySelector('.productName').innerText;
        let price1 = product.querySelector('.priceOne').innerText;
        let price2 = product.querySelector('.priceTwo').innerText;
        let priceNumber = parseFloat(price2.replace(/[^\d.]/g, ''));

        // Create a wrapper div using createElement
        let item = document.createElement('div');
        item.className = 'cart-item bg-white flex items-center p-5 gap-4 shadow-lg';
        item.innerHTML = `
            <div class="flex justify-between w-full items-center">
                <img src="${img}" class="h-20">
                <p class="w-36 text-sm p-2 font-medium text-green-800">${name}</p>
                <div>
                    <p class="text-xs w-20 text-gray-600">${price1}</p>
                    <p class="text-xs font-bold text-red-600">${price2}</p>
                </div>
            </div>
            <button class="remove-btn"><i class="uil uil-trash-alt text-2xl"></i></button>
            <div class="flex w-fit items-center gap-2">
                <button class="bg-green-800 text-lg px-3 py-1 font-bold text-white rounded-l-md minus">-</button>
                <p class="quantity" data-price="${priceNumber}">1</p>
                <button class="bg-green-800 text-lg px-2.5 py-1 font-bold text-white rounded-r-md plus">+</button>
            </div>
            <p class="text-sm w-32 total">₹${priceNumber.toFixed(2)}</p>
        `;
        cart.appendChild(item);

        // Now bind the functionality after adding
        const minusBtn = item.querySelector('.minus');
        const plusBtn = item.querySelector('.plus');
        const quantityEl = item.querySelector('.quantity');
        const totalEl = item.querySelector('.total');
        const removeBtn = item.querySelector('.remove-btn');

        // Plus button
        plusBtn.addEventListener('click', () => {
            let quantity = parseInt(quantityEl.innerText);
            quantity++;
            quantityEl.innerText = quantity;
            totalEl.innerText = '₹' + (quantity * quantityEl.dataset.price).toFixed(2);
            updateCartSummary();
        });

        // Minus button
        minusBtn.addEventListener('click', () => {
            let quantity = parseInt(quantityEl.innerText);
            quantity--;
            if (quantity <= 0) {
                item.remove();
                showToast("Item removed from cart!", "error");

                button.disabled = false;
                button.innerHTML = `<i class="uil uil-shopping-cart text-xl text-gray-300"></i>`;
                button.style.color = "";
            } else {
                quantityEl.innerText = quantity;
                totalEl.innerText = '₹' + (quantity * quantityEl.dataset.price).toFixed(2);
            }
            updateCartSummary();
        });

        // Trash (remove) button
        removeBtn.addEventListener('click', () => {
            item.remove();
            showToast("Item removed from cart!", "error");

            button.disabled = false;
            button.innerHTML = `<i class="uil uil-shopping-cart text-xl text-gray-300"></i>`;
            button.style.color = "";
            updateCartSummary();
        });

        updateCartSummary();
    });
});

function updateCartSummary() {
    let total = 0;
    const items = document.querySelectorAll('.cart-item');

    items.forEach(item => {
        const totalEl = item.querySelector('.total');
        if (totalEl) {
            let value = parseFloat(totalEl.innerText.replace(/[^\d.]/g, ''));
            total += value;
        }
    });

    const shipping = total > 0 ? 50 : 0;

    document.getElementById('subtotal').innerText = '₹' + total.toFixed(2);
    document.getElementById('shipping').innerText = '₹' + shipping.toFixed(2);
    document.getElementById('total').innerText = '₹' + (total + shipping).toFixed(2);
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `
        relative w-[300px] md:w-[400px] p-4 rounded-lg shadow-lg text-sm font-medium 
        ${type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}
        animate-slideIn
    `;
    toast.innerText = message;

    // Create progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'absolute bottom-0 left-0 h-1 bg-white';
    progressBar.style.width = '100%';
    progressBar.style.transition = 'width 3s linear';
    toast.appendChild(progressBar);

    // Append toast
    const container = document.getElementById('toast-container');
    container.appendChild(toast);

    // Trigger animation of progress bar
    setTimeout(() => {
        progressBar.style.width = '0%';
    }, 50); // slight delay ensures transition works

    // Auto-remove toast after 3s
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

