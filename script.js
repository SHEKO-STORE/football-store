const products = [
    {
        id: 1,
        name: "Air Zoom White Lightning",
        description: "تصميم أبيض انسيابي بلمسات نيون صفراء، خفيف الوزن للسرعة العالية.",
        price: 850,
        image: "images/shoe-white.jpg"
    },
    {
        id: 2,
        name: "Air Zoom Black & Gold Edition",
        description: "إصدار أسود فاخر بشعار ذهبي وتفاصيل برق بيضاء، ثبات مثالي.",
        price: 900,
        image: "images/shoe-black.jpg"
    },
    {
        id: 3,
        name: "Air Zoom Electric Blue",
        description: "أزرق ملكي بتفاصيل برق نيون ونعل مريح للملاعب الخماسية والنجيل.",
        price: 850,
        image: "images/shoe-blue.jpg"
    },
    {
        id: 4,
        name: "Air Zoom Solar Orange",
        description: "لون برتقالي ناري بشعار كحلي، تحكم فائق بالكرة وتسديدات دقيقة.",
        price: 880,
        image: "images/shoe-orange.jpg"
    }
];

let cart = [];

const productsGrid = document.getElementById('products-grid');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const totalPriceEl = document.getElementById('total-price');
const checkoutForm = document.getElementById('checkout-form');

// عرض المنتجات مباشرة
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

function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    updateCartUI();
}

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

cartBtn.addEventListener('click', () => cartModal.classList.remove('hidden'));
closeCart.addEventListener('click', () => cartModal.classList.add('hidden'));

// تأكيد الطلب للنسخة التجريبية (Demo)
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (cart.length === 0) {
        alert('السلة فارغة! اختر كوتشي أولاً.');
        return;
    }

    const orderId = Math.floor(1000 + Math.random() * 9000);
    alert(`تم استلام طلبك التجريبي بنجاح!\nرقم الطلب: #${orderId}\nالإجمالي: ${totalPriceEl.textContent} ج.م`);
    
    cart = [];
    updateCartUI();
    checkoutForm.reset();
    cartModal.classList.add('hidden');
});

renderProducts();
