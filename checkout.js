
let cart = [];
let couponDiscount = 0;

function loadCheckoutCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    renderOrderItems();
    updateOrderTotals();
    updateCartBadge();
}

// Отображение товаров в заказе
function renderOrderItems() {
    const orderItemsList = document.getElementById('orderItemsList');
    if (!orderItemsList) return;

    let html = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * (item.qty || item.quantity || 1);
        html += `
            <div class="order-item">
                <div class="order-item-info">
                    <span>${item.title || item.name} <small>×${item.qty || item.quantity || 1}</small></span>
                </div>
                <div class="order-item-price">$${itemTotal.toFixed(2)}</div>
            </div>
        `;
    });

    orderItemsList.innerHTML = html || '<p>No items in cart</p>';
}

// Обновление итогов
function updateOrderTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.qty || item.quantity || 1)), 0);
    const shipping = cart.length > 0 ? 16.00 : 0;
    const total = subtotal - couponDiscount + shipping;

    const subtotalEl = document.getElementById('orderSubtotal');
    const discountEl = document.getElementById('orderDiscount');
    const totalEl = document.getElementById('orderTotal');

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (discountEl) discountEl.textContent = `-$${couponDiscount.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

// Обновление бейджа корзины
function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + (item.qty || item.quantity || 1), 0);
        badge.textContent = totalItems;
    }
}

// Переключение формы купона
function initCouponToggle() {
    const toggle = document.getElementById('couponToggle');
    const form = document.getElementById('couponForm');
    
    if (toggle && form) {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            form.style.display = form.style.display === 'none' ? 'block' : 'none';
        });
    }
}

// Применение купона
function applyCheckoutCoupon() {
    const couponInput = document.getElementById('checkoutCouponCode');
    const code = couponInput ? couponInput.value.trim().toUpperCase() : '';
    
    if (code === 'SAVE10') {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.qty || item.quantity || 1)), 0);
        couponDiscount = subtotal * 0.1;
        updateOrderTotals();
        alert('Coupon applied! 10% discount');
    } else {
        alert('Invalid coupon code');
    }
}

// Оформление заказа - просто показать модальное окно
function placeOrder() {
    const firstName = document.getElementById('firstName').value;
    const email = document.getElementById('email').value;
    
    if (!firstName || !email) {
        alert('Please fill in required fields');
        return;
    }

    showThankYouModal();
}

// Показать модальное окно Thank You
function showThankYouModal() {
    const modal = document.getElementById('checkoutModal');
    if (!modal) return;

    const orderNumber = document.getElementById('orderNumber');
    const orderDate = document.getElementById('orderDate');
    const orderTotalFinal = document.getElementById('orderTotalFinal');
    const paymentMethodDisplay = document.getElementById('paymentMethodDisplay');

    if (orderNumber) {
        orderNumber.textContent = '#' + Math.floor(Math.random() * 100000);
    }
    
    if (orderDate) {
        const today = new Date();
        orderDate.textContent = today.toLocaleDateString();
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.qty || item.quantity || 1)), 0);
    const total = subtotal - couponDiscount + 16.00;
    
    if (orderTotalFinal) {
        orderTotalFinal.textContent = `$${total.toFixed(2)}`;
    }

    // Получение выбранного способа оплаты
    const selectedPayment = document.querySelector('input[name="payment"]:checked');
    if (selectedPayment && paymentMethodDisplay) {
        const paymentNames = {
            'paypal': 'Payment Method',
            'bank': 'Direct bank transfer',
            'cod': 'Cash on delivery'
        };
        paymentMethodDisplay.textContent = paymentNames[selectedPayment.value] || 'Cash on delivery';
    }

    renderModalOrderItems();

    // Обновление итога в модальном окне
    const modalTotal = document.getElementById('modalTotal');
    if (modalTotal) {
        modalTotal.textContent = `$${total.toFixed(2)}`;
    }

    modal.showModal();

    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

function renderModalOrderItems() {
    const modalOrderItems = document.getElementById('modalOrderItems');
    if (!modalOrderItems) return;

    let html = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * (item.qty || item.quantity || 1);
        html += `
            <div class="modal-order-item">
                <span>${item.title || item.name} <small>×${item.qty || item.quantity || 1}</small></span>
                <span>$${itemTotal.toFixed(2)}</span>
            </div>
        `;
    });

    modalOrderItems.innerHTML = html;
}

function trackOrder() {
    alert('Order tracking feature coming soon!');
}

function initModalClose() {
    const modal = document.getElementById('checkoutModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.close();
                window.location.href = './index.html';
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadCheckoutCart();
    initCouponToggle();
    initModalClose();
});
