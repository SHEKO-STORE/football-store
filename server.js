const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASS = "97356633m"; // كلمة مرور البائع

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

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

app.get('/api/products', (req, res) => {
    res.json(products);
});

// استقبال وحفظ الطلبات الجديدة
app.post('/api/orders', (req, res) => {
    const newOrder = {
        orderId: Math.floor(1000 + Math.random() * 9000),
        date: new Date().toLocaleString('ar-EG'),
        ...req.body
    };

    const ordersFile = path.join(__dirname, 'orders.json');
    let orders = [];

    if (fs.existsSync(ordersFile)) {
        orders = JSON.parse(fs.readFileSync(ordersFile, 'utf8'));
    }

    orders.unshift(newOrder); // إضافة الأحدث في الأعلى
    fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2), 'utf8');

    res.status(201).json({ message: 'تم حفظ الطلب', orderId: newOrder.orderId });
});

// عرض الطلبات للبائع (محمي بكلمة المرور)
app.post('/api/admin/orders', (req, res) => {
    if (req.body.password !== ADMIN_PASS) {
        return res.status(401).json({ error: 'كلمة المرور غير صحيحة' });
    }
    const ordersFile = path.join(__dirname, 'orders.json');
    if (!fs.existsSync(ordersFile)) return res.json([]);
    res.json(JSON.parse(fs.readFileSync(ordersFile, 'utf8')));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});