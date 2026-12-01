let products = [];
let cart = [];

const productsGrid = document.getElementById('products-grid');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalPriceEl = document.getElementById('total-price');
const checkoutForm = document.getElementById('checkout-form');

// 1. جلب المنتجات من السيرفر (server.js)
async function loadProducts() {
    try {
        const res = await fetch('/api/products');
        products = await res.json();
        renderProducts();
    } catch (err) {
        productsGrid.innerHTML = '<p style="color:#ef4444;">حدث خطأ أثناء تحميل المنتجات. تأكد من تشغيل السيرفر.</p>';
    }
}

// 2. عرض المنتجات في الصفحة
function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <select id="size-${product.id}" class="size-select">
                    <option value="40">المقاس: 40</option>
                    <option value="41">المقاس: 41</option>
                    <option value="42" selected>المقاس: 42</option>
                    <option value="43">المقاس: 43</option>
                    <option value="44">المقاس: 44</option>
                </select>
                <div class="price-row">
                    <span class="price">${product.price} ج.م</span>
                    <button class="add-btn" onclick="addToCart(${product.id})">أضف للسلة</button>
                </div>
            </div>
        </div>
    `).join('');
}

// 3. إضافة منتج للسلة
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const size = document.getElementById(`size-${productId}`).value;
    
    cart.push({
        cartItemId: Date.now(),
        id: product.id,
        name: product.name,
        price: product.price,
        size: size
    });
    
    updateCartUI();
}

// 4. حذف منتج من السلة
function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    updateCartUI();
}

// 5. تحديث واجهة السلة
function updateCartUI() {
    cartCount.textContent = cart.length;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color:#94a3b8;">السلة فارغة حالياً.</p>';
        totalPriceEl.textContent = '0';
        return;
    }

    let total = 0;
    cartItemsContainer.innerHTML = cart.map(item => {
        total += item.price;
        return `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <div style="font-size:0.85rem; color:#94a3b8;">المقاس: ${item.size} | ${item.price} ج.م</div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.cartItemId})">حذف</button>
            </div>
        `;
    }).join('');

    totalPriceEl.textContent = total;
}

// فتح وغلق نافذة السلة
cartBtn.addEventListener('click', () => cartModal.classList.remove('hidden'));
closeCart.addEventListener('click', () => cartModal.classList.add('hidden'));

// 6. إرسال الطلب الحقيقي إلى السيرفر (server.js) ليظهر في لوحة الأدمن
checkoutForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
        alert('السلة فارغة! اختر كوتشي أولاً.');
        return;
    }

    const orderData = {
        customerName: document.getElementById('customer-name').value,
        customerPhone: document.getElementById('customer-phone').value,
        customerAddress: document.getElementById('customer-address').value,
        items: cart,
        total: Number(totalPriceEl.textContent)
    };

    try {
        const res = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });
        const result = await res.json();
        
        if (res.ok) {
            alert(`تم استلام طلبك بنجاح! رقم الطلب: #${result.orderId}`);
            cart = [];
            updateCartUI();
            checkoutForm.reset();
            cartModal.classList.add('hidden');
        }
    } catch (err) {
        alert('فشل إرسال الطلب، تأكد من اتصال السيرفر.');
    }
});

// تشغيل جلب المنتجات من السيرفر عند فتح الصفحة
loadProducts();