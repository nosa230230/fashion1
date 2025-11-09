// البيانات الأساسية للمنتجات
const products = {
    men: [
        {id:1, name:"تيشيرت رجالي", price:250, img:"https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?auto=format&fit=crop&w=500&q=80"},
        {id:3, name:"جاكيت جلد", price:700, img:"https://images.unsplash.com/photo-1551861568-2b1e006b7dc3?auto=format&fit=crop&w=500&q=80", originalPrice: 850},
        {id:4, name:"سروال جينز", price:300, img:"https://images.unsplash.com/photo-1618354691370-719c48a20b12?auto=format&fit=crop&w=500&q=80"},
        {id:6, name:"حذاء رياضي", price:600, img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"},
        {id:7, name:"قميص رسمي", price:400, img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=80"},
        {id:12, name:"بدلة رجالية", price:1500, img:"https://images.unsplash.com/photo-1594938373333-0355783b1c16?auto=format&fit=crop&w=500&q=80", originalPrice: 1800},
        {id:14, name:"بنطلون كاجوال", price:320, img:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80"},
        {id:20, name:"ربطة عنق", price:180, img:"https://images.unsplash.com/photo-1593030103066-0093718efeb9?auto=format&fit=crop&w=500&q=80"},
        {id:29, name:"قميص بولو", price:280, img:"https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=500&q=80"},
        {id:30, name:"جاكيت رياضي", price:550, img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80"},
        {id:33, name:"تيشيرت بولو رجالي", price:320, img:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=80"},
        {id:34, name:"سروال كاجوال", price:380, img:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=500&q=80"},
        {id:35, name:"جاكيت شتوي", price:850, img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80", originalPrice: 950},
        {id:36, name:"قميص كتان", price:450, img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=80"},
        {id:37, name:"بدلة سهرة", price:2200, img:"https://images.unsplash.com/photo-1594938373333-0355783b1c16?auto=format&fit=crop&w=500&q=80"},
        {id:38, name:"جوارب قطنية", price:60, img:"https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=500&q=80"},
        {id:39, name:"حذاء جلد طبيعي", price:1200, img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80", originalPrice: 1400},
        {id:40, name:"ساعة يد فاخرة", price:1800, img:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=500&q=80"},
        {id:41, name:"نظارة شمسية كلاسيكية", price:400, img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80"},
        {id:42, name:"حقيبة كتف جلدية", price:750, img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80"}
    ],
    women: [
        {id:2, name:"فستان نسائي", price:450, img:"https://images.unsplash.com/photo-1495121605193-b116b5b09c41?auto=format&fit=crop&w=500&q=80"},
        {id:5, name:"بلوزة نسائية", price:350, img:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=500&q=80"},
        {id:8, name:"تنورة نسائية", price:280, img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80"},
        {id:11, name:"حقيبة يد", price:550, img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80", originalPrice: 650},
        {id:13, name:"بلوزة صوف", price:420, img:"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=500&q=80"},
        {id:17, name:"معطف شتوي", price:900, img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80"},
        {id:19, name:"سوار نسائي", price:200, img:"https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=500&q=80"},
        {id:21, name:"قميص نوم", price:220, img:"https://images.unsplash.com/photo-1583496661160-fb5886a13d77?auto=format&fit=crop&w=500&q=80"},
        {id:23, name:"بلazer نسائي", price:650, img:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80"},
        {id:28, name:"ملابس داخلية", price:120, img:"https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=500&q=80"},
        {id:43, name:"فستان سهرة طويل", price:850, img:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=500&q=80"},
        {id:44, name:"جينز نسائي مضييق", price:420, img:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80"},
        {id:45, name:"بلوزة حرير", price:580, img:"https://images.unsplash.com/photo-1583496661160-fb5886a13d77?auto=format&fit=crop&w=500&q=80", originalPrice: 680},
        {id:46, name:"تنورة جلد", price:680, img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80"},
        {id:47, name:"جاكيت جينز", price:720, img:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80"},
        {id:48, name:"فساتين صيفية", price:380, img:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=500&q=80"},
        {id:49, name:"حذاء كعب عالي", price:650, img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80", originalPrice: 750},
        {id:50, name:"حقيبة سفر نسائية", price:950, img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80"},
        {id:51, name:"مجوهرات ذهبية", price:1200, img:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=500&q=80"},
        {id:52, name:"سوار فاخر", price:350, img:"https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=500&q=80"},
        {id:53, name:"عقد لؤلؤ", price:780, img:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=80"},
        {id:54, name:"أقراط أنيقة", price:220, img:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=500&q=80"},
        {id:55, name:"حزام جلد نسائي", price:280, img:"https://images.unsplash.com/photo-1548123370-b42b38cf0e6d?auto=format&fit=crop&w=500&q=80"}
    ],
    kids: [
        {id:9, name:"ساعة يد", price:1200, img:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=500&q=80"},
        {id:10, name:"نظارة شمسية", price:350, img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80"},
        {id:15, name:"جوارب", price:80, img:"https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=500&q=80"},
        {id:16, name:"قبعة", price:150, img:"https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=500&q=80"},
        {id:18, name:"حذاء كاجوال", price:500, img:"https://images.unsplash.com/photo-1560769684-5507c57e6a97?auto=format&fit=crop&w=500&q=80", originalPrice: 600},
        {id:22, name:"حزام جلد", price:250, img:"https://images.unsplash.com/photo-1548123370-b42b38cf0e6d?auto=format&fit=crop&w=500&q=80"},
        {id:24, name:"شورت رياضي", price:180, img:"https://images.unsplash.com/photo-1506629905607-e48b0e67d879?auto=format&fit=crop&w=500&q=80"},
        {id:25, name:"تيشيرت أطفال", price:150, img:"https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=500&q=80"},
        {id:26, name:"فساتين أطفال", price:320, img:"https://images.unsplash.com/photo-1599447292183-31e5f9119078?auto=format&fit=crop&w=500&q=80"},
        {id:27, name:"بدلة أطفال", price:480, img:"https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=500&q=80"},
        {id:31, name:"حقيبة ظهر", price:400, img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80"},
        {id:32, name:"شنطة سفر", price:800, img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=500&q=80"},
        {id:56, name:"ملابس مواليد", price:180, img:"https://images.unsplash.com/photo-1584305574647-469b2280cc6a?auto=format&fit=crop&w=500&q=80"},
        {id:57, name:"بيجاما أطفال", price:120, img:"https://images.unsplash.com/photo-1584305574647-469b2280cc6a?auto=format&fit=crop&w=500&q=80"},
        {id:58, name:"جاكيت أطفال", price:280, img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80"},
        {id:59, name:"بنطلون جينز أطفال", price:220, img:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80", originalPrice: 280},
        {id:60, name:"قميص أطفال", price:140, img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=80"},
        {id:61, name:"فستان طفلة", price:260, img:"https://images.unsplash.com/photo-1599447292183-31e5f9119078?auto=format&fit=crop&w=500&q=80"},
        {id:62, name:"حذاء أطفال", price:320, img:"https://images.unsplash.com/photo-1560769684-5507c57e6a97?auto=format&fit=crop&w=500&q=80"},
        {id:63, name:"قبعة شتوية أطفال", price:90, img:"https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=500&q=80"},
        {id:64, name:"جوارب أطفال", price:50, img:"https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=500&q=80"},
        {id:65, name:"حقيبة مدرسية", price:350, img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80"},
        {id:66, name:"ملابس سباحة أطفال", price:180, img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80"},
        {id:67, name:"بدلة نوم أطفال", price:130, img:"https://images.unsplash.com/photo-1584305574647-469b2280cc6a?auto=format&fit=crop&w=500&q=80"},
        {id:68, name:"معطف أطفال", price:420, img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80"},
        {id:69, name:"بلوزة أطفال", price:160, img:"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=500&q=80"},
        {id:70, name:"تنورة طفلة", price:190, img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80"},
        {id:71, name:"شورت أطفال", price:110, img:"https://images.unsplash.com/photo-1506629905607-e48b0e67d879?auto=format&fit=crop&w=500&q=80"},
        {id:72, name:"حذاء رياضي أطفال", price:380, img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80", originalPrice: 450},
        {id:73, name:"قميص نوم أطفال", price:100, img:"https://images.unsplash.com/photo-1583496661160-fb5886a13d77?auto=format&fit=crop&w=500&q=80"},
        {id:74, name:"جاكيت رياضي أطفال", price:320, img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80"},
        {id:75, name:"ملابس داخلية أطفال", price:70, img:"https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=500&q=80"},
        {id:76, name:"قفازات أطفال", price:60, img:"https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=500&q=80"},
        {id:77, name:"وشاح أطفال", price:85, img:"https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?auto=format&fit=crop&w=500&q=80"},
        {id:78, name:"نظارة شمسية أطفال", price:120, img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80"},
        {id:79, name:"حقيبة يد أطفال", price:180, img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80"},
        {id:80, name:"إكسسوارات شعر أطفال", price:65, img:"https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=500&q=80"},
        {id:81, name:"ساعة يد أطفال", price:150, img:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=500&q=80"},
        {id:82, name:"حذاء حفلة أطفال", price:280, img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80"}
    ]
};

// المتغيرات العامة
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
});

// تهيئة الصفحة
function initializePage() {
    updateCartCount();
    setupMobileMenu();
    handleScroll();
    setupSearchAndFilter();
    initializeCategoryNavigation();
    initializeBrandsSection();
    initializeStatsSection();
    observeElements();
    
    // إذا كانت صفحة المنتجات، عرض جميع المنتجات
    if (window.location.pathname.includes('products.html')) {
        displayAllProducts();
    }
    
    // تفعيل العدادات عند التمرير إلى قسم الإحصائيات
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    statsObserver.unobserve(entry.target);
                }
            });
        });
        
        statsObserver.observe(statsSection);
    }
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // التمرير للتحكم في الهيدر
    window.addEventListener('scroll', handleScroll);
    
    // زر العودة للأعلى
    window.addEventListener('scroll', toggleBackToTop);
    
    // القائمة المتنقلة
    const menuToggle = document.querySelector('.menu-toggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // إغلاق السلة
    const closeCart = document.querySelector('.close-cart');
    if (closeCart) {
        closeCart.addEventListener('click', closeCartModal);
    }
    
    // فتح السلة عند النقر على الأيقونة
    const cartIcon = document.getElementById('cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', openCartModal);
    }
    
    // إعداد زر الدفع
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
}

// التحكم في الهيدر عند التمرير
function handleScroll() {
    const header = document.querySelector('header');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

// التمرير إلى الأعلى
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// إظهار/إخفاء زر العودة للأعلى
function toggleBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    if (backToTopBtn) {
        if (window.scrollY > 500) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    }
}

// القائمة المتنقلة
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
        
        // إغلاق القائمة عند النقر على رابط
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
            });
        });
    }
}

function toggleMobileMenu() {
    const nav = document.querySelector('nav');
    if (nav) {
        nav.classList.toggle('active');
    }
}

// البحث والفلترة في المنتجات
function setupSearchAndFilter() {
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const sortSelect = document.getElementById('sort-select');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', filterProducts);
    }
}

// فلترة المنتجات
function filterProducts() {
    const searchTerm = document.getElementById('search-input')?.value.toLowerCase() || '';
    const category = document.getElementById('category-filter')?.value || 'all';
    const sortBy = document.getElementById('sort-select')?.value || 'default';
    
    let filteredProducts = [];
    
    // فلترة حسب الفئة
    if (category === 'all') {
        filteredProducts = [
            ...products.men,
            ...products.women,
            ...products.kids
        ];
    } else {
        filteredProducts = [...products[category]];
    }
    
    // فلترة حسب البحث
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm)
        );
    }
    
    // ترتيب المنتجات
    switch(sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            // الترتيب الافتراضي
            break;
    }
    
    // عرض المنتجات المفلترة
    displayFilteredProducts(filteredProducts);
}

// عرض جميع المنتجات
function displayAllProducts() {
    const productsContainer = document.getElementById('products-container');
    if (!productsContainer) return;
    
    // جمع جميع المنتجات
    const allProducts = [
        ...products.men,
        ...products.women,
        ...products.kids
    ];
    
    displayFilteredProducts(allProducts);
}

// عرض المنتجات المفلترة
function displayFilteredProducts(filteredProducts) {
    const productsContainer = document.getElementById('products-container');
    if (!productsContainer) return;
    
    productsContainer.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search" style="font-size: 48px; color: #ccc; margin-bottom: 20px;"></i>
                <h3>لا توجد منتجات مطابقة للبحث</h3>
                <p>حاول استخدام كلمات بحث أخرى أو تصفح الفئات المختلفة</p>
            </div>
        `;
        return;
    }
    
    filteredProducts.forEach((product, index) => {
        const productElement = createProductElement(product, index);
        productsContainer.appendChild(productElement);
    });
}

// إنشاء عنصر منتج
function createProductElement(product, index) {
    const div = document.createElement('div');
    div.className = 'product';
    div.style.animationDelay = `${index * 0.05}s`;
    
    let priceHTML = `<div class="price">${product.price} جنيه</div>`;
    if (product.originalPrice) {
        priceHTML = `
            <div class="price">
                <span class="original-price">${product.originalPrice} جنيه</span>
                ${product.price} جنيه
            </div>
        `;
    }
    
    div.innerHTML = `
        <img src="${product.img}" alt="${product.name}" loading="lazy">
        <div class="product-info">
            <h3>${product.name}</h3>
            ${priceHTML}
            <button class="buy-btn" onclick="addToCart(${product.id})">🛒 أضف للسلة</button>
        </div>
    `;
    
    return div;
}

// إدارة السلة
function addToCart(productId) {
    let product = null;
    
    // البحث عن المنتج في جميع الفئات
    for (const category in products) {
        product = products[category].find(p => p.id === productId);
        if (product) break;
    }
    
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    updateCartCount();
    showNotification('تمت الإضافة إلى السلة بنجاح!');
    
    // فتح السلة تلقائياً
    openCartModal();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    updateCartCount();
    showNotification('تم إزالة المنتج من السلة');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
            updateCartCount();
        }
    }
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    const taxAmount = document.getElementById('tax-amount');
    const finalPrice = document.getElementById('final-price');
    
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div id="empty-cart">سلة المشتريات فارغة</div>';
        totalPrice.textContent = '0';
        taxAmount.textContent = '0';
        finalPrice.textContent = '0';
    } else {
        let total = 0;
        
        cart.forEach(item => {
            total += item.price * item.quantity;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price} جنيه</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">✖</button>
            `;
            
            cartItems.appendChild(cartItem);
        });
        
        const tax = total * 0.14;
        const final = total + tax;
        
        totalPrice.textContent = total;
        taxAmount.textContent = tax.toFixed(2);
        finalPrice.textContent = final.toFixed(2);
    }
    
    // حفظ السلة في localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function openCartModal() {
    const cartModal = document.getElementById('cart-modal');
    if (cartModal) {
        cartModal.classList.add('open');
    }
}

function closeCartModal() {
    const cartModal = document.getElementById('cart-modal');
    if (cartModal) {
        cartModal.classList.remove('open');
    }
}

// إشعارات
function showNotification(message, isError = false) {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    if (isError) {
        notification.classList.add('error');
    }
    
    // إضافة الأنماط
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        padding: 15px 25px;
        background: ${isError ? '#e74c3c' : '#2ecc71'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        transform: translateX(400px);
        transition: transform 0.4s ease;
        z-index: 1000;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // إظهار الإشعار
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // إخفاء الإشعار بعد 3 ثوانٍ
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 400);
    }, 3000);
}

// الدفع
function checkout() {
    if (cart.length === 0) {
        showNotification('السلة فارغة!', true);
        return;
    }
    
    showNotification('شكراً لشرائك! سيتم تحويلك لصفحة الدفع قريباً.');
    
    // محاكاة عملية الدفع
    setTimeout(() => {
        cart = [];
        updateCart();
        updateCartCount();
        closeCartModal();
        localStorage.removeItem('cart');
    }, 2000);
}

// تهيئة أقسام التنقل
function initializeCategoryNavigation() {
    const categoryNav = document.querySelector('.categories-container');
    if (!categoryNav) return;

    // إضافة أقسام التنقل إذا لم تكن موجودة
    if (categoryNav.children.length === 0) {
        const categories = [
            { name: 'الكل', icon: 'fas fa-star', category: 'all' },
            { name: 'الرجالي', icon: 'fas fa-male', category: 'men' },
            { name: 'الحريمي', icon: 'fas fa-female', category: 'women' },
            { name: 'الأطفال', icon: 'fas fa-child', category: 'kids' },
            { name: 'العروض', icon: 'fas fa-tag', category: 'offers' },
            { name: 'الأكثر مبيعاً', icon: 'fas fa-fire', category: 'bestsellers' }
        ];

        categories.forEach(cat => {
            const button = document.createElement('button');
            button.className = 'category-nav-item';
            button.setAttribute('data-category', cat.category);
            button.innerHTML = `
                <i class="${cat.icon}"></i>
                ${cat.name}
            `;
            
            button.addEventListener('click', function() {
                switchCategory(cat.category);
                updateActiveCategory(this);
            });
            
            categoryNav.appendChild(button);
        });

        // تعيين القسم النشط افتراضياً
        const firstButton = categoryNav.querySelector('.category-nav-item');
        if (firstButton) {
            firstButton.classList.add('active');
        }
    }
}

// تبديل الأقسام
function switchCategory(category) {
    const productsContainer = document.getElementById('products-container');
    if (!productsContainer) return;

    let filteredProducts = [];

    switch(category) {
        case 'all':
            filteredProducts = [...products.men, ...products.women, ...products.kids];
            break;
        case 'men':
            filteredProducts = products.men;
            break;
        case 'women':
            filteredProducts = products.women;
            break;
        case 'kids':
            filteredProducts = products.kids;
            break;
        case 'offers':
            // المنتجات التي لها سعر أصلي (عروض)
            filteredProducts = [
                ...products.men,
                ...products.women,
                ...products.kids
            ].filter(product => product.originalPrice);
            break;
        case 'bestsellers':
            // محاكاة المنتجات الأكثر مبيعاً (نختار عشوائياً)
            const allProducts = [...products.men, ...products.women, ...products.kids];
            filteredProducts = allProducts
                .sort(() => Math.random() - 0.5)
                .slice(0, 12);
            break;
        default:
            filteredProducts = [...products.men, ...products.women, ...products.kids];
    }

    displayFilteredProducts(filteredProducts);
    
    // إضافة تأثير الانتقال
    productsContainer.style.opacity = '0';
    setTimeout(() => {
        productsContainer.style.opacity = '1';
    }, 300);
}

// تحديث القسم النشط
function updateActiveCategory(activeButton) {
    const allButtons = document.querySelectorAll('.category-nav-item');
    allButtons.forEach(btn => btn.classList.remove('active'));
    activeButton.classList.add('active');
}

// تهيئة قسم العلامات التجارية
function initializeBrandsSection() {
    const brandsGrid = document.querySelector('.brands-grid');
    if (!brandsGrid || brandsGrid.children.length > 0) return;

    const brands = [
        { name: 'نايك', logo: 'N', description: 'أحذية وملابس رياضية' },
        { name: 'أديداس', logo: 'A', description: 'ملابس رياضية عصرية' },
        { name: 'زارا', logo: 'Z', description: 'موضة سريعة وأنيقة' },
        { name: 'H&M', logo: 'H', description: 'أزياء بأسعار مناسبة' },
        { name: 'LV', logo: 'L', description: 'فاخرة وعصرية' },
        { name: 'جوتشي', logo: 'G', description: 'تصميمات فاخرة' }
    ];

    brands.forEach(brand => {
        const brandCard = document.createElement('div');
        brandCard.className = 'brand-card fade-in-up';
        brandCard.innerHTML = `
            <div class="brand-logo">${brand.logo}</div>
            <h3>${brand.name}</h3>
            <p>${brand.description}</p>
        `;
        
        brandCard.addEventListener('click', function() {
            showNotification(`جاري تحميل منتجات ${brand.name}`);
            // يمكن إضافة فلترة حسب العلامة التجارية هنا
        });
        
        brandsGrid.appendChild(brandCard);
    });

    // تفعيل تأثير الظهور
    observeElements();
}

// تهيئة قسم الإحصائيات
function initializeStatsSection() {
    const statsGrid = document.querySelector('.stats-grid');
    if (!statsGrid || statsGrid.children.length > 0) return;

    const stats = [
        { number: '50,000+', label: 'عميل سعيد' },
        { number: '5,000+', label: 'منتج متنوع' },
        { number: '100+', label: 'علامة تجارية' },
        { number: '24/7', label: 'دعم فني' }
    ];

    stats.forEach(stat => {
        const statItem = document.createElement('div');
        statItem.className = 'stat-item fade-in-up';
        statItem.innerHTML = `
            <div class="stat-number">${stat.number}</div>
            <div class="stat-label">${stat.label}</div>
        `;
        statsGrid.appendChild(statItem);
    });

    // تفعيل تأثير الظهور
    observeElements();
}

// مراقبة العناصر للظهور
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

// عدادات متحركة للإحصائيات
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current).toLocaleString() + '+';
        }, 20);
    });
}