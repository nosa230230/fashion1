// تهيئة صفحة المنتجات
document.addEventListener('DOMContentLoaded', function() {
    displayAllProducts();
    setupProductFilters();
});

// عرض جميع المنتجات
function displayAllProducts() {
    const productsContainer = document.getElementById('products-container');
    if (!productsContainer) return;
    
    productsContainer.innerHTML = '';
    
    // جمع جميع المنتجات
    const allProducts = [
        ...products.men,
        ...products.women,
        ...products.kids
    ];
    
    // عرض المنتجات
    allProducts.forEach((product, index) => {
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

// إعداد فلاتر المنتجات
function setupProductFilters() {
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

// فلترة وترتيب المنتجات
function filterProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    const sortBy = document.getElementById('sort-select').value;
    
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