// ==================== DATA ====================
const products = [
    // Electronics
    { id: 1, name: "Samsung Galaxy S24 Ultra", brand: "Samsung", category: "mobiles", price: 129999, originalPrice: 149999, rating: 4.5, reviews: 12453, image: "📱", discount: 13, badge: "Trending", features: ["12GB RAM", "256GB Storage", "200MP Camera", "5000mAh Battery", "S Pen Included"], delivery: "Free delivery by Tomorrow", seller: "Samsung Official" },
    { id: 2, name: "iPhone 15 Pro Max", brand: "Apple", category: "mobiles", price: 159900, originalPrice: 179900, rating: 4.6, reviews: 8921, image: "📱", discount: 11, badge: "New", features: ["A17 Pro Chip", "256GB Storage", "48MP Camera", "Titanium Design", "USB-C"], delivery: "Free delivery by Tomorrow", seller: "Apple Store" },
    { id: 3, name: "OnePlus 12 5G", brand: "OnePlus", category: "mobiles", price: 64999, originalPrice: 74999, rating: 4.4, reviews: 5678, image: "📱", discount: 13, features: ["Snapdragon 8 Gen 3", "16GB RAM", "256GB Storage", "50MP Hasselblad Camera", "100W Charging"], delivery: "Free delivery by Tomorrow", seller: "OnePlus Store" },
    { id: 4, name: "Xiaomi 14 Ultra", brand: "Xiaomi", category: "mobiles", price: 79999, originalPrice: 89999, rating: 4.3, reviews: 3456, image: "📱", discount: 11, features: ["Leica Camera", "Snapdragon 8 Gen 3", "16GB RAM", "5000mAh Battery", "90W Charging"], delivery: "Free delivery in 2 days", seller: "Mi Store" },
    { id: 5, name: "Realme GT 5 Pro", brand: "Realme", category: "mobiles", price: 39999, originalPrice: 49999, rating: 4.2, reviews: 2345, image: "📱", discount: 20, badge: "Bestseller", features: ["Snapdragon 8 Gen 3", "12GB RAM", "256GB Storage", "50MP Camera", "100W Charging"], delivery: "Free delivery by Tomorrow", seller: "Realme Store" },

    // Electronics
    { id: 6, name: "Sony WH-1000XM5 Headphones", brand: "Sony", category: "electronics", price: 29990, originalPrice: 39990, rating: 4.7, reviews: 15678, image: "🎧", discount: 25, badge: "Bestseller", features: ["Industry Leading ANC", "30hr Battery", "Multipoint Connection", "Speak-to-Chat", "LDAC Hi-Res Audio"], delivery: "Free delivery by Tomorrow", seller: "Sony Store" },
    { id: 7, name: "Boat Rockerz 550 Headphones", brand: "Boat", category: "electronics", price: 1799, originalPrice: 3990, rating: 4.1, reviews: 45678, image: "🎧", discount: 55, badge: "Best Value", features: ["20mm Drivers", "50hr Playback", "Bluetooth 5.0", "Foldable Design", "IPX5 Rating"], delivery: "Free delivery by Tomorrow", seller: "Boat Official" },
    { id: 8, name: "JBL Flip 6 Speaker", brand: "JBL", category: "electronics", price: 11999, originalPrice: 14999, rating: 4.5, reviews: 8765, image: "🔊", discount: 20, features: ["IP67 Waterproof", "12hr Playtime", "PartyBoost", "JBL Pro Sound", "USB-C Charging"], delivery: "Free delivery in 2 days", seller: "JBL Store" },
    { id: 9, name: "Apple AirPods Pro 2nd Gen", brand: "Apple", category: "electronics", price: 24900, originalPrice: 27900, rating: 4.6, reviews: 23456, image: "🎵", discount: 11, badge: "New", features: ["Active Noise Cancellation", "Adaptive Transparency", "Personalized Spatial Audio", "USB-C Charging", "6hr Battery"], delivery: "Free delivery by Tomorrow", seller: "Apple Store" },
    { id: 10, name: "Samsung Galaxy Buds2 Pro", brand: "Samsung", category: "electronics", price: 9999, originalPrice: 17999, rating: 4.3, reviews: 6789, image: "🎵", discount: 44, badge: "Deal of the Day", features: ["24-bit Hi-Fi Sound", "ANC", "360 Audio", "IPX7 Water Resistant", "5hr Battery"], delivery: "Free delivery by Tomorrow", seller: "Samsung Official" },

    // Fashion - Men
    { id: 11, name: "Nike Air Max 270 Sneakers", brand: "Nike", category: "fashion", price: 12995, originalPrice: 16995, rating: 4.4, reviews: 3456, image: "👟", discount: 24, features: ["Air Max Unit", "Flyknit Upper", "Rubber Outsole", "Lightweight Design", "Multiple Colors"], delivery: "Free delivery in 3 days", seller: "Nike Store" },
    { id: 12, name: "Adidas Ultraboost 22 Running Shoes", brand: "Adidas", category: "fashion", price: 15999, originalPrice: 19999, rating: 4.5, reviews: 2345, image: "👟", discount: 20, features: ["Boost Midsole", "Primeknit Upper", "Continental Rubber", "Responsive Cushioning", "Sustainable Materials"], delivery: "Free delivery in 3 days", seller: "Adidas Store" },
    { id: 13, name: "Levi's 511 Slim Fit Jeans", brand: "Levi's", category: "fashion", price: 2999, originalPrice: 4999, rating: 4.2, reviews: 12345, image: "👖", discount: 40, badge: "Trending", features: ["Slim Fit", "Stretch Fabric", "Classic 5-Pocket", "Button Closure", "Multiple Washes"], delivery: "Free delivery by Tomorrow", seller: "Levi's Store" },
    { id: 14, name: "Polo Ralph Lauren Classic Fit Polo", brand: "Ralph Lauren", category: "fashion", price: 5999, originalPrice: 7999, rating: 4.3, reviews: 1890, image: "👕", discount: 25, features: ["100% Cotton", "Classic Fit", "Embroidered Logo", "Ribbed Collar", "Multiple Colors"], delivery: "Free delivery in 2 days", seller: "Ralph Lauren Store" },
    { id: 15, name: "US Polo Assn. Casual Shirt", brand: "US Polo", category: "fashion", price: 1499, originalPrice: 2999, rating: 4.0, reviews: 5678, image: "👔", discount: 50, badge: "Bestseller", features: ["Regular Fit", "Cotton Blend", "Full Sleeves", "Printed Design", "Machine Washable"], delivery: "Free delivery by Tomorrow", seller: "US Polo Store" },

    // Fashion - Women
    { id: 16, name: "Saree Silk Embroidered", brand: "Manyavar", category: "fashion", price: 4999, originalPrice: 9999, rating: 4.4, reviews: 2345, image: "👗", discount: 50, badge: "Bestseller", features: ["Pure Silk", "Embroidered Work", "Blouse Included", "Free Size", "Designer Collection"], delivery: "Free delivery in 3 days", seller: "Manyavar Store" },
    { id: 17, name: "Anarkali Suit Set", brand: "W", category: "fashion", price: 3499, originalPrice: 6999, rating: 4.3, reviews: 1234, image: "👗", discount: 50, features: ["Georgette Fabric", "Printed Design", "Included Dupatta", "Regular Fit", "Multiple Sizes"], delivery: "Free delivery by Tomorrow", seller: "W Store" },
    { id: 18, name: "Kurti Rayon A-Line", brand: "Biba", category: "fashion", price: 1299, originalPrice: 2499, rating: 4.1, reviews: 3456, image: "👚", discount: 48, features: ["Rayon Fabric", "A-Line Style", "3/4th Sleeves", "Printed Design", "Machine Washable"], delivery: "Free delivery by Tomorrow", seller: "Biba Store" },

    // Home & Furniture
    { id: 19, name: "King Size Bed with Storage", brand: "Wakefit", category: "home", price: 24999, originalPrice: 44999, rating: 4.5, reviews: 4567, image: "🛏️", discount: 44, badge: "Bestseller", features: ["Engineered Wood", "Hydraulic Storage", "King Size", "10 Year Warranty", "Free Installation"], delivery: "Free delivery & installation in 5 days", seller: "Wakefit Store" },
    { id: 20, name: "6 Seater Dining Table Set", brand: "HomeTown", category: "home", price: 18999, originalPrice: 35999, rating: 4.3, reviews: 2345, image: "🪑", discount: 47, features: ["Sheesham Wood", "6 Chairs Included", "Glass Top", "Carving Design", "1 Year Warranty"], delivery: "Free delivery & installation in 7 days", seller: "HomeTown Store" },
    { id: 21, name: "Sofa 3+1+1 Seater", brand: "Godrej Interio", category: "home", price: 39999, originalPrice: 69999, rating: 4.4, reviews: 1234, image: "🛋️", discount: 43, features: ["Fabric Upholstered", "Solid Wood Frame", "5 Seater", "Stain Resistant", "5 Year Warranty"], delivery: "Free delivery & installation in 7 days", seller: "Godrej Interio Store" },
    { id: 22, name: "Queen Size Mattress Memory Foam", brand: "Sleepwell", category: "home", price: 12999, originalPrice: 21999, rating: 4.6, reviews: 8765, image: "🛏️", discount: 41, badge: "Top Rated", features: ["Memory Foam", "Queen Size", "10 Year Warranty", "Orthopedic Support", "Removable Cover"], delivery: "Free delivery by Tomorrow", seller: "Sleepwell Store" },
    { id: 23, name: "Office Chair Ergonomic", brand: "Green Soul", category: "home", price: 14999, originalPrice: 24999, rating: 4.5, reviews: 5678, image: "🪑", discount: 40, features: ["Lumbar Support", "Adjustable Armrest", "Mesh Back", "Heavy Duty", "3 Year Warranty"], delivery: "Free delivery in 3 days", seller: "Green Soul Store" },

    // Appliances
    { id: 24, name: "Samsung 55\" 4K Smart TV", brand: "Samsung", category: "appliances", price: 49990, originalPrice: 74990, rating: 4.5, reviews: 3456, image: "📺", discount: 33, badge: "Bestseller", features: ["55 Inch 4K UHD", "Crystal Processor", "Smart TV", "HDR10+", "20W Sound"], delivery: "Free delivery & installation in 3 days", seller: "Samsung Store" },
    { id: 25, name: "LG 8kg Front Load Washing Machine", brand: "LG", category: "appliances", price: 34990, originalPrice: 49990, rating: 4.6, reviews: 4567, image: "🧺", discount: 30, features: ["8kg Capacity", "Inverter Direct Drive", "AI DD Technology", "Steam Wash", "10 Year Warranty"], delivery: "Free delivery & installation in 3 days", seller: "LG Store" },
    { id: 26, name: "Whirlpool 265L Double Door Fridge", brand: "Whirlpool", category: "appliances", price: 26990, originalPrice: 34990, rating: 4.4, reviews: 2345, image: "❄️", discount: 23, features: ["265L Capacity", "Frost Free", "IntelliSense Technology", "Zeolite Technology", "2 Year Warranty"], delivery: "Free delivery & installation in 3 days", seller: "Whirlpool Store" },
    { id: 27, name: "Voltas 1.5 Ton Inverter AC", brand: "Voltas", category: "appliances", price: 38990, originalPrice: 54990, rating: 4.3, reviews: 5678, image: "❄️", discount: 29, badge: "Energy Star", features: ["1.5 Ton", "Inverter Compressor", "5 Star Rating", "Copper Condenser", "5 Year Warranty"], delivery: "Free delivery & installation in 3 days", seller: "Voltas Store" },
    { id: 28, name: "Dyson V15 Detect Vacuum", brand: "Dyson", category: "appliances", price: 59900, originalPrice: 72900, rating: 4.7, reviews: 1234, image: "🧹", discount: 18, badge: "Premium", features: ["Laser Dust Detection", "60min Runtime", "LCD Screen", "HEPA Filtration", "Multiple Attachments"], delivery: "Free delivery by Tomorrow", seller: "Dyson Store" },

    // Grocery
    { id: 29, name: "Fortune Sunlite Refined Oil 5L", brand: "Fortune", category: "grocery", price: 699, originalPrice: 899, rating: 4.2, reviews: 23456, image: "🫒", discount: 22, features: ["5 Litre", "Refined Sunflower Oil", "Light & Healthy", "Puf Pack", "Freshness Guaranteed"], delivery: "Free delivery by Tomorrow", seller: "Fortune Store" },
    { id: 30, name: "Aashirvaad Atta 10kg", brand: "Aashirvaad", category: "grocery", price: 449, originalPrice: 599, rating: 4.4, reviews: 45678, image: "🌾", discount: 25, badge: "Bestseller", features: ["10kg Pack", "Whole Wheat Atta", "Sharbati Wheat", "Freshly Ground", "No Maida Added"], delivery: "Free delivery by Tomorrow", seller: "Aashirvaad Store" },
    { id: 31, name: "Tata Salt Iodised 1kg (Pack of 4)", brand: "Tata", category: "grocery", price: 196, originalPrice: 240, rating: 4.5, reviews: 67890, image: "🧂", discount: 18, features: ["1kg x 4 Pack", "Iodised Salt", "Fortified with Iodine", "Free Flowing", "Vacuum Evaporated"], delivery: "Free delivery by Tomorrow", seller: "Tata Store" },
    { id: 32, name: "Basmati Rice 10kg", brand: "Daawat", category: "grocery", price: 899, originalPrice: 1199, rating: 4.3, reviews: 12345, image: "🍚", discount: 25, features: ["10kg Pack", "Extra Long Grain", "Aged Basmati", "Non-Sticky", "Premium Quality"], delivery: "Free delivery by Tomorrow", seller: "Daawat Store" },

    // Beauty
    { id: 33, name: "L'Oreal Paris Foundation", brand: "L'Oreal", category: "beauty", price: 699, originalPrice: 999, rating: 4.3, reviews: 5678, image: "💄", discount: 30, features: ["24hr Stay", "Matte Finish", "SPF 18", "Lightweight", "Multiple Shades"], delivery: "Free delivery by Tomorrow", seller: "L'Oreal Store" },
    { id: 34, name: "Maybelline Mascara Volume Express", brand: "Maybelline", category: "beauty", price: 399, originalPrice: 599, rating: 4.2, reviews: 8765, image: "👁️", discount: 33, badge: "Bestseller", features: ["Volume Express", "Waterproof", "Buildable Formula", "Easy Wash", "Clump Free"], delivery: "Free delivery by Tomorrow", seller: "Maybelline Store" },
    { id: 35, name: "Neutrogena Sunscreen SPF 50", brand: "Neutrogena", category: "beauty", price: 549, originalPrice: 799, rating: 4.5, reviews: 4567, image: "☀️", discount: 31, features: ["SPF 50+", "Helioplex Technology", "Non-Greasy", "Water Resistant", "Dermatologist Tested"], delivery: "Free delivery by Tomorrow", seller: "Neutrogena Store" },

    // Toys & Baby
    { id: 36, name: "LEGO Technic Porsche 911", brand: "LEGO", category: "toys", price: 14999, originalPrice: 19999, rating: 4.8, reviews: 2345, image: "🧩", discount: 25, badge: "Premium", features: ["1580 Pieces", "Ages 16+", "Moving Pistons", "Functional Steering", "Display Stand"], delivery: "Free delivery in 3 days", seller: "LEGO Store" },
    { id: 37, name: "Hot Wheels Track Set 5-Lane", brand: "Hot Wheels", category: "toys", price: 1999, originalPrice: 2999, rating: 4.4, reviews: 5678, image: "🏎️", discount: 33, features: ["5-Lane Race", "2 Cars Included", "Loop & Jump", "Connectable", "Battery Free"], delivery: "Free delivery by Tomorrow", seller: "Hot Wheels Store" },
    { id: 38, name: "Barbie Dreamhouse Playset", brand: "Barbie", category: "toys", price: 8999, originalPrice: 12999, rating: 4.5, reviews: 3456, image: "🏠", discount: 31, features: ["3-Story House", "7 Rooms", "Working Elevator", "Furniture Included", "Lights & Sounds"], delivery: "Free delivery in 3 days", seller: "Barbie Store" },

    // Books
    { id: 39, name: "Atomic Habits by James Clear", brand: "Penguin", category: "books", price: 399, originalPrice: 699, rating: 4.7, reviews: 56789, image: "📖", discount: 43, badge: "Bestseller", features: ["Paperback", "320 Pages", "Self-Help", "English", "International Bestseller"], delivery: "Free delivery by Tomorrow", seller: "Penguin Store" },
    { id: 40, name: "Rich Dad Poor Dad", brand: "Plata Publishing", category: "books", price: 299, originalPrice: 499, rating: 4.6, reviews: 34567, image: "📚", discount: 40, badge: "Classic", features: ["Paperback", "336 Pages", "Finance", "English", "Timeless Classic"], delivery: "Free delivery by Tomorrow", seller: "Plata Store" },

    // Sports
    { id: 41, name: "Yonex Badminton Racket", brand: "Yonex", category: "sports", price: 2999, originalPrice: 4999, rating: 4.5, reviews: 4567, image: "🏸", discount: 40, features: ["Graphite Frame", "Light Weight", "Isometric Head", "Grip Included", "Carry Bag"], delivery: "Free delivery by Tomorrow", seller: "Yonx Store" },
    { id: 42, name: "Nivia Storm Football", brand: "Nivia", category: "sports", price: 599, originalPrice: 999, rating: 4.2, reviews: 8765, image: "⚽", discount: 40, features: ["Size 5", "Machine Stitched", "Synthetic Leather", "Butyl Bladder", "FIFA Approved Look"], delivery: "Free delivery by Tomorrow", seller: "Nivia Store" },
    { id: 43, name: "Cosco Cricket Bat Kashmir Willow", brand: "Cosco", category: "sports", price: 899, originalPrice: 1499, rating: 4.1, reviews: 3456, image: "🏏", discount: 40, features: ["Kashmir Willow", "Full Size", "Short Handle", "Cane Handle", "Cover Included"], delivery: "Free delivery in 2 days", seller: "Cosco Store" },
    { id: 44, name: "Fitbit Charge 5 Fitness Tracker", brand: "Fitbit", category: "sports", price: 12999, originalPrice: 17999, rating: 4.4, reviews: 5678, image: "⌚", discount: 28, badge: "Trending", features: ["Built-in GPS", "Heart Rate Monitor", "Sleep Tracking", "Stress Management", "7 Day Battery"], delivery: "Free delivery by Tomorrow", seller: "Fitbit Store" },
    { id: 45, name: "Boldfit Yoga Mat 6mm", brand: "Boldfit", category: "sports", price: 699, originalPrice: 1499, rating: 4.3, reviews: 12345, image: "🧘", discount: 53, badge: "Bestseller", features: ["6mm Thickness", "Non-Slip", "TPE Material", "Carrying Strap", "Multiple Colors"], delivery: "Free delivery by Tomorrow", seller: "Boldfit Store" }
];

// ==================== STATE ====================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentSlide = 0;
let currentCategory = 'all';
let currentProducts = [...products];
let searchQuery = '';

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    renderDeals();
    initSlider();
    startTimer();
    updateCartCount();
    initBackToTop();
});

// ==================== SLIDER ====================
function initSlider() {
    const slider = document.getElementById('heroSlider');
    const slides = slider.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('sliderDots');
    
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
    });
    
    setInterval(() => nextSlide(), 5000);
}

function nextSlide() {
    const slides = document.querySelectorAll('.hero-slide');
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
}

function prevSlide() {
    const slides = document.querySelectorAll('.hero-slide');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlider();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

function updateSlider() {
    const slider = document.getElementById('heroSlider');
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    document.querySelectorAll('.slider-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

// ==================== TIMER ====================
function startTimer() {
    let hours = 5, minutes = 23, seconds = 45;
    
    setInterval(() => {
        if (seconds > 0) {
            seconds--;
        } else if (minutes > 0) {
            minutes--;
            seconds = 59;
        } else if (hours > 0) {
            hours--;
            minutes = 59;
            seconds = 59;
        }
        
        const timer = document.getElementById('timer');
        if (timer) {
            timer.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }
    }, 1000);
}

// ==================== RENDER PRODUCTS ====================
function renderProducts(productsToRender) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    if (productsToRender.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try different search or filter criteria</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = productsToRender.map(product => `
        <div class="product-card" onclick="openProductDetail(${product.id})">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            <button class="product-wishlist ${wishlist.includes(product.id) ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})">
                <i class="fas fa-heart"></i>
            </button>
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <span class="product-brand">${product.brand}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="rating">${product.rating} <i class="fas fa-star"></i></span>
                    <span class="rating-count">(${formatNumber(product.reviews)})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">₹${formatNumber(product.price)}</span>
                    <span class="original-price">₹${formatNumber(product.originalPrice)}</span>
                    <span class="discount">${product.discount}% off</span>
                </div>
                <p class="product-delivery">${product.delivery}</p>
                <div class="product-actions" onclick="event.stopPropagation()">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-buy-now" onclick="buyNow(${product.id})">Buy Now</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ==================== RENDER DEALS ====================
function renderDeals() {
    const grid = document.getElementById('dealsGrid');
    if (!grid) return;
    
    const deals = products
        .sort((a, b) => b.discount - a.discount)
        .slice(0, 8);
    
    grid.innerHTML = deals.map(product => `
        <div class="deal-card" onclick="openProductDetail(${product.id})">
            <span class="deal-badge">${product.discount}% OFF</span>
            <div class="deal-image">${product.image}</div>
            <h4 class="deal-name">${product.name.substring(0, 30)}...</h4>
            <p class="deal-price">₹${formatNumber(product.price)}</p>
            <p class="deal-original-price">₹${formatNumber(product.originalPrice)}</p>
            <p class="deal-discount">You Save ₹${formatNumber(product.originalPrice - product.price)}</p>
        </div>
    `).join('');
}

// ==================== SEARCH ====================
function searchProducts() {
    const input = document.getElementById('searchInput');
    searchQuery = input.value.toLowerCase().trim();
    
    currentCategory = 'all';
    
    let filtered = products;
    
    if (searchQuery) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery) ||
            p.brand.toLowerCase().includes(searchQuery) ||
            p.category.toLowerCase().includes(searchQuery) ||
            p.features.some(f => f.toLowerCase().includes(searchQuery)) ||
            p.seller.toLowerCase().includes(searchQuery)
        );
    }
    
    document.getElementById('productsTitle').textContent = searchQuery 
        ? `Search Results for "${searchQuery}" (${filtered.length} found)` 
        : 'All Products';
    
    currentProducts = filtered;
    renderProducts(filtered);
    
    const productsSection = document.getElementById('productsGrid');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function searchByBrand(brand) {
    document.getElementById('searchInput').value = brand;
    searchProducts();
    document.getElementById('productsGrid').scrollIntoView({ behavior: 'smooth' });
}

// ==================== CATEGORY FILTER ====================
function filterByCategory(category) {
    currentCategory = category;
    
    let filtered = products;
    
    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }
    
    if (searchQuery) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery) ||
            p.brand.toLowerCase().includes(searchQuery)
        );
    }
    
    document.getElementById('productsTitle').textContent = category === 'all' 
        ? 'All Products' 
        : `${category.charAt(0).toUpperCase() + category.slice(1)}`;
    
    currentProducts = filtered;
    renderProducts(filtered);
    document.getElementById('productsGrid').scrollIntoView({ behavior: 'smooth' });
}

// ==================== SORT & FILTER ====================
function sortProducts() {
    const sortBy = document.getElementById('sortSelect').value;
    let sorted = [...currentProducts];
    
    switch(sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'discount':
            sorted.sort((a, b) => b.discount - a.discount);
            break;
        case 'newest':
            sorted.sort((a, b) => b.id - a.id);
            break;
    }
    
    renderProducts(sorted);
}

function filterByPrice() {
    const range = document.getElementById('filterPrice').value;
    let filtered = [...products];
    
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    
    if (range !== 'all') {
        const [min, max] = range.split('-').map(Number);
        filtered = filtered.filter(p => p.price >= min && p.price <= max);
    }
    
    if (searchQuery) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery) ||
            p.brand.toLowerCase().includes(searchQuery)
        );
    }
    
    currentProducts = filtered;
    renderProducts(filtered);
}

function filterByRating() {
    const rating = document.getElementById('filterRating').value;
    let filtered = [...products];
    
    if (currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    
    if (rating !== 'all') {
        filtered = filtered.filter(p => p.rating >= Number(rating));
    }
    
    if (searchQuery) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery) ||
            p.brand.toLowerCase().includes(searchQuery)
        );
    }
    
    currentProducts = filtered;
    renderProducts(filtered);
}

// ==================== CART ====================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${product.name.substring(0, 30)} added to cart!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
        }
    }
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cartCount').forEach(el => {
        el.textContent = count;
    });
}

function buyNow(productId) {
    addToCart(productId);
    window.location.href = 'cart.html';
}

// ==================== WISHLIST ====================
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Removed from wishlist', 'error');
    } else {
        wishlist.push(productId);
        showToast('Added to wishlist!', 'success');
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    renderProducts(currentProducts);
}

// ==================== PRODUCT DETAIL ====================
function openProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('quickViewModal');
    const content = document.getElementById('modalContent');
    
    content.innerHTML = `
        <div class="modal-image">${product.image}</div>
        <div class="modal-details">
            <h2>${product.name}</h2>
            <p style="color: var(--text-gray); text-transform: uppercase; font-size: 12px; letter-spacing: 1px;">${product.brand}</p>
            <div class="product-rating">
                <span class="rating">${product.rating} <i class="fas fa-star"></i></span>
                <span class="rating-count">(${formatNumber(product.reviews)} reviews)</span>
            </div>
            <div class="product-price">
                <span class="current-price">₹${formatNumber(product.price)}</span>
                <span class="original-price">₹${formatNumber(product.originalPrice)}</span>
                <span class="discount">${product.discount}% off</span>
            </div>
            <p style="color: var(--green); font-weight: 600;">You Save ₹${formatNumber(product.originalPrice - product.price)}</p>
            
            <div class="modal-features">
                <h3>Key Features</h3>
                <ul>
                    ${product.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>
            
            <p style="font-size: 14px; color: var(--text-gray); margin: 15px 0;">
                <strong>Seller:</strong> ${product.seller}<br>
                <strong>Delivery:</strong> ${product.delivery}
            </p>
            
            <div class="modal-actions">
                <button class="btn-add-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="btn-buy-now" onclick="buyNow(${product.id})">Buy Now</button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('quickViewModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on overlay click
document.getElementById('quickViewModal')?.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        closeModal();
    }
});

// ==================== DROPDOWN ====================
function toggleDropdown(id) {
    const dropdown = document.getElementById(id);
    dropdown.classList.toggle('show');
}

// Close dropdown on outside click
document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-menu').forEach(d => d.classList.remove('show'));
    }
});

// ==================== TOAST ====================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ==================== BACK TO TOP ====================
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        btn.classList.toggle('show', window.scrollY > 300);
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== UTILITIES ====================
function formatNumber(num) {
    return num.toLocaleString('en-IN');
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
    if (e.key === '/' && !e.target.matches('input')) {
        e.preventDefault();
        document.getElementById('searchInput')?.focus();
    }
});
