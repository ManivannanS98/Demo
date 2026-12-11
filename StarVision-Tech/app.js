/**
 * StarVision Tech - Main Application Logic
 */

// --- Global Application State ---
let cart = [];
let activeTrade = 'cctv_plan';
let activeCategoryFilter = 'all';

// --- Data Definitions ---

// Products Catalog
const PRODUCTS_DATA = [
    {
        id: 'p1',
        title: 'StarVision 4K Dome IP Security Camera',
        category: 'CCTV Cameras',
        price: 0,
        rating: 4.8,
        reviewsCount: 124,
        badge: 'Best Seller',
        description: 'Commercial-grade 4K dome security camera with smart AI human/vehicle detection, infrared night vision (up to 100ft), built-in microphone, PoE power, and weather-proof IP67 rating.',
        specs: {
            'Resolution': '4K UHD (3840 x 2160)',
            'Night Vision': 'Smart IR up to 100ft',
            'Lens Type': '2.8mm Fixed Lens',
            'Durability': 'IP67 Weatherproof',
            'Warranty': '3-Year StarVision Care'
        },
        svg: `<svg class="prod-svg" viewBox="0 0 24 24" width="100" height="100" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="9" opacity="0.15" fill="currentColor"/>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor"/>
            <circle cx="12" cy="12" r="5" stroke="currentColor"/>
            <circle cx="12" cy="12" r="2" fill="#FF6B00"/>
            <path d="M12 18v2M12 4v2M18 12h2M4 12h2" stroke="currentColor" stroke-linecap="round"/>
        </svg>`
    },
    {
        id: 'p2',
        title: '8-Channel PoE Network Video Recorder (NVR)',
        category: 'CCTV Cameras',
        price: 389.99,
        rating: 4.9,
        reviewsCount: 78,
        badge: 'Pro Grade',
        description: 'Professional 8-channel NVR with pre-installed 2TB surveillance-grade hard drive. Supports up to 4K recording, automated backups, remote access app, and smart video analytics.',
        specs: {
            'Channels': '8 channels (PoE ports)',
            'Storage': '2TB HDD (Expandable to 10TB)',
            'Video Output': 'HDMI / VGA',
            'Decoding Cap': '8ch @ 4K',
            'Network Interface': '1 RJ-45 Gigabit Port'
        },
        svg: `<svg class="prod-svg" viewBox="0 0 24 24" width="100" height="100" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="2" y="5" width="20" height="14" rx="2" opacity="0.15" fill="currentColor"/>
            <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor"/>
            <line x1="2" y1="14" x2="22" y2="14" stroke="currentColor"/>
            <circle cx="6" cy="10" r="1.5" fill="#FF6B00"/>
            <circle cx="11" cy="10" r="1.5" fill="#FF6B00"/>
            <circle cx="16" cy="10" r="1.5" fill="#FF6B00"/>
            <rect x="5" y="16" width="3" height="1" stroke="currentColor"/>
            <rect x="16" y="16" width="3" height="1" stroke="currentColor"/>
        </svg>`
    },
    {
        id: 'p3',
        title: 'StarVision Sentinel Pro Workstation PC',
        category: 'Computer Hardware',
        price: 0,
        rating: 4.9,
        reviewsCount: 62,
        badge: 'Custom Built',
        description: 'Engineered for high productivity and continuous tasks. Features AMD Ryzen 7 processor, 32GB DDR5 RAM, 1TB NVMe Gen4 SSD, and dedicated graphics card. Pre-configured for operations.',
        specs: {
            'Processor': 'AMD Ryzen 7 (8-Core, 4.6 GHz)',
            'Memory': '32GB DDR5 5600MHz Dual-Channel',
            'Storage': '1TB PCIe Gen4 NVMe SSD',
            'Graphics': 'NVIDIA GTX 1650 4GB',
            'Operating System': 'Windows 11 Pro Licensed'
        },
        svg: `<svg class="prod-svg" viewBox="0 0 24 24" width="100" height="100" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="5" y="2" width="14" height="20" rx="2" opacity="0.15" fill="currentColor"/>
            <rect x="5" y="2" width="14" height="20" rx="2" stroke="currentColor"/>
            <circle cx="12" cy="6" r="2" stroke="currentColor"/>
            <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor"/>
            <line x1="8" y1="16" x2="16" y2="16" stroke="currentColor"/>
            <line x1="8" y1="20" x2="16" y2="20" stroke="currentColor"/>
        </svg>`
    },
    {
        id: 'p4',
        title: 'StarVision AX3000 Wi-Fi 6 Access Point',
        category: 'Networking',
        price: 0,
        rating: 4.7,
        reviewsCount: 95,
        badge: 'Trending',
        description: 'High-speed Wi-Fi 6 access point delivering speeds up to 3.0 Gbps. Equipped with smart beamforming, PoE power support, and guest network isolation for secure business networks.',
        specs: {
            'Standards': 'Wi-Fi 6 (802.11ax)',
            'Speed': 'Up to 3000 Mbps',
            'Antennas': 'Internal High-Gain Arrays',
            'Interface': '1 PoE Gigabit WAN Port',
            'Features': 'MU-MIMO, Guest Network, PoE'
        },
        svg: `<svg class="prod-svg" viewBox="0 0 24 24" width="100" height="100" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M2 18h20v4H2v-4z" opacity="0.15" fill="currentColor"/>
            <path d="M2 18h20v4H2v-4z" stroke="currentColor"/>
            <path d="M4 18v-8M8 18V6M16 18V6M20 18v-8" stroke="currentColor" stroke-linecap="round"/>
            <circle cx="6" cy="20" r="1" fill="#FF6B00"/>
            <circle cx="18" cy="20" r="1" fill="#FF6B00"/>
        </svg>`
    },
    {
        id: 'p5',
        title: 'StarVision 1TB PCIe Gen4 NVMe SSD',
        category: 'Accessories',
        price: 0,
        rating: 4.8,
        reviewsCount: 154,
        badge: 'Speed King',
        description: 'Supercharge your system\'s load times. Features read speeds up to 7,400 MB/s and write speeds up to 6,500 MB/s. Features custom aluminum heatsink for stable temperature controls.',
        specs: {
            'Interface': 'PCIe Gen 4.0 x4, NVMe 1.4',
            'Read Speed': 'Up to 7,400 MB/s',
            'Write Speed': 'Up to 6,500 MB/s',
            'Form Factor': 'M.2 2280',
            'Heatsink': 'Advanced Aluminum Included'
        },
        svg: `<svg class="prod-svg" viewBox="0 0 24 24" width="100" height="100" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="3" y="8" width="18" height="8" rx="1" opacity="0.15" fill="currentColor"/>
            <rect x="3" y="8" width="18" height="8" rx="1" stroke="currentColor"/>
            <line x1="6" y1="8" x2="6" y2="16" stroke="currentColor"/>
            <rect x="8" y="10" width="3" height="4" stroke="currentColor"/>
            <rect x="13" y="10" width="3" height="4" stroke="currentColor"/>
            <line x1="19" y1="10" x2="19" y2="14" stroke="currentColor"/>
        </svg>`
    },
    {
        id: 'p6',
        title: 'Cat6 Shielded Solid Ethernet Cable (1000ft)',
        category: 'Networking',
        price: 179.99,
        rating: 4.9,
        reviewsCount: 42,
        badge: 'Bulk Buy',
        description: 'Premium shielded twisted pair (STP) Cat6 installation wire. Features 23 AWG solid copper conductors and waterproof HDPE jacket. Ideal for outdoor cameras and riser installs.',
        specs: {
            'Length': '1000 Feet Reel-in-Box',
            'Conductor': '23 AWG Solid Bare Copper',
            'Shielding': 'Foil Shielded Twisted Pair (F/UTP)',
            'Rating': 'CMR Riser Rated',
            'Support': 'Up to 10 Gbps Ethernet'
        },
        svg: `<svg class="prod-svg" viewBox="0 0 24 24" width="100" height="100" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="8" opacity="0.15" fill="currentColor"/>
            <circle cx="12" cy="12" r="8" stroke="currentColor"/>
            <circle cx="12" cy="12" r="3" stroke="currentColor"/>
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" stroke-linecap="round"/>
        </svg>`
    }
];

// Toolkit Builder Tool Packs
const TOOLKIT_BUNDLES = {
    cctv_plan: {
        title: 'Standard CCTV Installation Pack',
        items: [
            { id: 'c1', name: 'StarVision 4K Dome IP Camera (x4)', price:599.96, required: true },
            { id: 'c2', name: '8-Channel PoE Network Video Recorder', price: 389.99, required: true },
            { id: 'c3', name: 'Cat6 Waterproof Ethernet Cable (500ft)', price: 95.00, required: true },
            { id: 'c4', name: 'Surge Protection RJ45 Connectors (x10)', price: 19.99, required: false },
            { id: 'c5', name: 'Extended Smartphone Remote App Setup', price: 50.00, required: false }
        ]
    },
    biometric_plan: {
        title: 'Access Control & Biometric Security Setup',
        items: [
            { id: 'b1', name: 'AI Face & Fingerprint Attendance Terminal', price: 0, required: true },
            { id: 'b2', name: '600lbs Heavy-Duty Electromagnetic Door Lock (EM Lock)', price: 0, required: true },
            { id: 'b3', name: 'Infrared Touchless Push-to-Exit Sensor Button', price: 0, required: true },
            { id: 'b4', name: '12V 5A Access Control Power Supply with Battery Backup', price: 0, required: true },
            { id: 'b5', name: 'Proximity RFID Smart Keycards & Keyfobs (Pack of 25)', price: 0, required: false },
            { id: 'b6', name: 'Cloud Time-Attendance & Door Access Management Software', price: 0, required: false }
        ]
    },
    office_plan: {
        title: 'Office Desktop Workstation Setup',
        items: [
            { id: 'o1', name: 'Sentinel Pro Workstation PC', price: 1249.99, required: true },
            { id: 'o2', name: '27-inch IPS UltraSharp Monitor', price: 249.99, required: true },
            { id: 'o3', name: 'Wireless Keyboard & Ergonomic Mouse', price: 59.99, required: false },
            { id: 'o4', name: 'Gigabit Dual-Band Wi-Fi Adapter', price: 29.99, required: false },
            { id: 'o5', name: 'Microsoft Office 365 License (1-Year)', price: 99.99, required: true }
        ]
    },
    network_plan: {
        title: 'Networking Plan',
        items: [
            { id: 'n1', name: '12U Heavy-Duty Server Cabinet', price: 189.99, required: true },
            { id: 'n2', name: '24-Port Gigabit Smart Managed Switch', price: 219.99, required: true },
            { id: 'n3', name: 'AX3000 Wi-Fi 6 Router System', price: 129.50, required: true },
            { id: 'n4', name: '24-Port Cat6 Shielded Patch Panel', price: 45.00, required: false },
            { id: 'n5', name: '1500VA Battery Backup UPS Supply', price: 199.99, required: false }
        ]
    },
    support_plan: {
        title: 'Premium Managed IT Support Contract',
        items: [
            { id: 's1', name: 'Monthly Diagnostic & Maintenance Retainer', price: 99.00, required: true },
            { id: 's2', name: '24/7 Telephone Help Desk Priority Access', price: 49.99, required: true },
            { id: 's3', name: 'Remote Malware & Virus Removal Retainer', price: 39.99, required: false },
            { id: 's4', name: 'Bi-Weekly Data Backup Cloud Protection', price: 29.99, required: false },
            { id: 's5', name: 'Annual On-Site Physical System Cleaning', price: 80.00, required: false }
        ]
    },
    web_plan: {
        title: 'Custom Web & Software Development Setup',
        items: [
            { id: 'w1', name: 'Custom UI/UX Website & Mobile Design', price: 0, required: true },
            { id: 'w2', name: 'Full-Stack Responsive Web Development', price: 0, required: true },
            { id: 'w3', name: 'Domain Setup, Cloud Hosting & SSL Certificate', price: 0, required: true },
            { id: 'w4', name: 'SEO Optimization & Google Search Console Setup', price: 0, required: false },
            { id: 'w5', name: 'Ongoing Maintenance & Security Patch Retainer', price: 0, required: false }
        ]
    }
};

// Map items chosen in toolkit builder
let selectedToolkitItems = {};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Load local storage
    if (localStorage.getItem('starvision_cart')) {
        try {
            cart = JSON.parse(localStorage.getItem('starvision_cart'));
        } catch (e) {
            cart = [];
        }
    }
    
    // Set theme from storage
    const savedTheme = localStorage.getItem('starvision_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    // Initial renders
    renderProducts();
    initializeToolkitBuilder();
    checkStoreStatus();
    updateCartDOM();
    initTypewriter();
    initCapabilitiesCarousel();

    // Event listeners
    setupEventListeners();
});

// --- Theme Toggle ---
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('starvision_theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');
    if (!sunIcon || !moonIcon) return;
    
    if (theme === 'dark') {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    } else {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }
}

// --- Dynamic Store Status ---
function checkStoreStatus() {
    const badge = document.getElementById('status-badge');
    const text = document.getElementById('status-text');
    if (!badge || !text) return;

    // Use current time
    const now = new Date();
    const day = now.getDay(); // 0 is Sunday, 6 is Saturday
    const hour = now.getHours();
    
    let isOpen = false;
    let closingTime = "";
    let openingTime = "";

    if (day >= 1 && day <= 5) {
        // Monday - Friday (8 AM - 6 PM)
        if (hour >= 8 && hour < 18) {
            isOpen = true;
            closingTime = "6:00 PM";
        } else {
            isOpen = false;
            if (day === 5) {
                openingTime = "tomorrow at 9:00 AM";
            } else {
                openingTime = "tomorrow at 8:00 AM";
            }
        }
    } else if (day === 6) {
        // Saturday (9 AM - 3 PM)
        if (hour >= 9 && hour < 15) {
            isOpen = true;
            closingTime = "3:00 PM";
        } else {
            isOpen = false;
            openingTime = "Monday at 8:00 AM";
        }
    } else {
        // Sunday
        isOpen = false;
        openingTime = "tomorrow at 8:00 AM";
    }

    // Update styling
    if (isOpen) {
        badge.className = 'status-indicator-badge open-badge';
        text.textContent = `OPEN NOW • Closes at ${closingTime}`;
    } else {
        badge.className = 'status-indicator-badge closed-badge';
        text.textContent = `CLOSED NOW • Opens ${openingTime}`;
    }
}

// --- Product Catalog Rendering ---
function renderProducts() {
    const container = document.getElementById('products-grid-container');
    if (!container) return;

    container.innerHTML = '';
    
    const filtered = PRODUCTS_DATA.filter(prod => {
        if (activeCategoryFilter === 'all') return true;
        return prod.category.toLowerCase() === activeCategoryFilter.toLowerCase();
    });

    if (filtered.length === 0) {
        container.innerHTML = `<p class="no-products">No tools match the selected department.</p>`;
        return;
    }

    filtered.forEach(prod => {
        const ratingStars = '★'.repeat(Math.round(prod.rating)) + '☆'.repeat(5 - Math.round(prod.rating));
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-id', prod.id);
        
        card.innerHTML = `
            ${prod.badge ? `<span class="product-badge-tag">${prod.badge}</span>` : ''}
            <div class="product-image-container">
                ${prod.svg}
                <div class="product-actions-overlay">
                    <button class="btn btn-secondary btn-sm quick-view-btn" style="color:white" data-id="${prod.id}">Quick View</button>
                </div>
            </div>
            <div class="product-info-block">
                <span class="product-cat">${prod.category}</span>
                <h3 class="product-title-text">${prod.title}</h3>
                <div class="product-rating" aria-label="${prod.rating} stars out of 5">
                    <span>${ratingStars}</span>
                    <span class="rate-count">(${prod.reviewsCount})</span>
                </div>
                <div class="product-footer-price">
                    <span class="product-card-price"> ${prod.price.toFixed(2)}</span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// --- Toolkit Builder ---
function initializeToolkitBuilder() {
    // Get selectors
    const tradeButtons = document.querySelectorAll('.trade-btn');
    tradeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tradeButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            activeTrade = btn.getAttribute('data-trade');
            loadToolkitItems();
        });
    });

    loadToolkitItems();
}

function loadToolkitItems() {
    const container = document.getElementById('toolkit-items-container');
    const titleEl = document.getElementById('active-toolkit-title');
    if (!container || !titleEl) return;

    const toolkit = TOOLKIT_BUNDLES[activeTrade];
    titleEl.textContent = toolkit.title;

    // Reset current checked state for active trade
    selectedToolkitItems[activeTrade] = {};

    container.innerHTML = '';
    toolkit.items.forEach(item => {
        // Initialize as true
        selectedToolkitItems[activeTrade][item.id] = true;
        
        const row = document.createElement('div');
        row.className = 'toolkit-item-row';
        row.setAttribute('data-item-id', item.id);
        
        row.innerHTML = `
            <label class="item-left">
                <input type="checkbox" class="toolkit-cb" data-item-id="${item.id}" checked ${item.required ? 'disabled' : ''}>
                <span class="item-text">${item.name} ${item.required ? '<span class="req-indicator">(Core Tool)</span>' : ''}</span>
            </label>
        `;
        
        container.appendChild(row);
    });

    // Add checkbox handlers
    const cbs = container.querySelectorAll('.toolkit-cb');
    cbs.forEach(cb => {
        cb.addEventListener('change', (e) => {
            const itemId = cb.getAttribute('data-item-id');
            const row = container.querySelector(`[data-item-id="${itemId}"]`);
            
            selectedToolkitItems[activeTrade][itemId] = cb.checked;
            
            if (cb.checked) {
                row.classList.remove('inactive');
            } else {
                row.classList.add('inactive');
            }
            calculateToolkitPrices();
        });
    });

    calculateToolkitPrices();
}

function calculateToolkitPrices() {
    const regPriceEl = document.getElementById('toolkit-reg-price');
    const bundlePriceEl = document.getElementById('toolkit-bundle-price');
    if (!regPriceEl || !bundlePriceEl) return;

    const toolkit = TOOLKIT_BUNDLES[activeTrade];
    let regularTotal = 0;

    toolkit.items.forEach(item => {
        if (selectedToolkitItems[activeTrade][item.id]) {
            regularTotal += item.price;
        }
    });

    const bundleTotal = regularTotal * 0.9; // 10% discount

    regPriceEl.textContent = `${regularTotal.toFixed(2)}`;
    bundlePriceEl.textContent = `${bundleTotal.toFixed(2)}`;
}

function addToolkitToCart() {
    const toolkit = TOOLKIT_BUNDLES[activeTrade];
    let addedCount = 0;
    
    // Create a bundle object to place in the cart at a 10% discount
    // Or add individual items with a 10% discount. 
    // Adding them as a singular compound kit package is extremely clear in checkout:
    let bundleParts = [];
    let totalPrice = 0;
    
    toolkit.items.forEach(item => {
        if (selectedToolkitItems[activeTrade][item.id]) {
            bundleParts.push(item.name);
            totalPrice += item.price;
        }
    });
    
    if (bundleParts.length === 0) return;
    
    const bundleFinalPrice = totalPrice * 0.9;
    
    const cartItem = {
        id: `bundle_${activeTrade}_${Date.now()}`,
        title: `${toolkit.title} (Custom Bundle)`,
        price: bundleFinalPrice,
        category: 'Bundle',
        quantity: 1,
        details: bundleParts.join(', '),
        isBundle: true
    };
    
    cart.push(cartItem);
    saveCart();
    updateCartDOM();
    showToast(`Added Custom ${toolkit.title} to cart!`);
    openCartDrawer();
}

// --- Cart Actions & State Synchronization ---
function addProductToCart(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId && !item.isBundle);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            category: product.category,
            quantity: 1,
            isBundle: false
        });
    }

    saveCart();
    updateCartDOM();
    showToast(`Added ${product.title} to cart!`);
}

function updateCartQuantity(cartItemId, newQty) {
    const item = cart.find(i => i.id === cartItemId);
    if (!item) return;

    if (newQty <= 0) {
        cart = cart.filter(i => i.id !== cartItemId);
    } else {
        item.quantity = newQty;
    }

    saveCart();
    updateCartDOM();
}

function removeCartItem(cartItemId) {
    const item = cart.find(i => i.id === cartItemId);
    cart = cart.filter(i => i.id !== cartItemId);
    saveCart();
    updateCartDOM();
    if (item) {
        showToast(`Removed ${item.title}`);
    }
}

function saveCart() {
    localStorage.setItem('starvision_cart', JSON.stringify(cart));
}

function updateCartDOM() {
    const cartCountBadge = document.getElementById('cart-count');
    const drawerCount = document.getElementById('cart-drawer-count');
    const container = document.getElementById('cart-items-container');
    const footer = document.getElementById('cart-footer');
    
    const subtotalEl = document.getElementById('cart-subtotal-val');
    const taxEl = document.getElementById('cart-tax-val');
    const totalEl = document.getElementById('cart-total-val');

    if (!cartCountBadge || !drawerCount || !container || !footer) return;

    // Calculate totals
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const finalTotal = subtotal + tax;

    // Update header metrics
    cartCountBadge.textContent = totalItems;
    drawerCount.textContent = totalItems;

    // Empty state logic
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty-state">
                <svg viewBox="0 0 24 24" width="60" height="60" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <p>Your cart is empty. Start adding StarVision Tech products or setups.</p>
                <a href="#products" class="btn btn-secondary btn-sm" id="cart-empty-shop-btn">Browse Shop</a>
            </div>
        `;
        footer.style.display = 'none';
        
        // Setup inner shop button listener
        const shopBtn = document.getElementById('cart-empty-shop-btn');
        if (shopBtn) {
            shopBtn.addEventListener('click', closeCartDrawer);
        }
        return;
    }

    footer.style.display = 'flex';
    container.innerHTML = '';

    cart.forEach(item => {
        const itemRow = document.createElement('div');
        itemRow.className = 'cart-item';
        
        // Define small graphic indicators
        let itemIcon = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>`;
        if (item.category === 'CCTV Cameras') {
            itemIcon = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 18v2M12 4v2M18 12h2M4 12h2" stroke-linecap="round"/></svg>`;
        } else if (item.category === 'Computer Hardware') {
            itemIcon = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="13" rx="2"/><path d="M6 21h12M12 16v5M8 12h8" stroke-linecap="round"/></svg>`;
        } else if (item.category === 'Networking') {
            itemIcon = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 10v4M18 10v4" stroke-linecap="round"/></svg>`;
        } else if (item.isBundle) {
            itemIcon = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`;
        }

        itemRow.innerHTML = `
            <div class="cart-item-image">${itemIcon}</div>
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.title}</h4>
                ${item.details ? `<p style="font-size:0.75rem; color: var(--text-tertiary); margin-bottom: 6px;">Contains: ${item.details}</p>` : ''}
                <span class="cart-item-price">${item.price.toFixed(2)} each</span>
                <div class="cart-item-actions">
                    <div class="quantity-controller">
                        <button class="qty-btn dec-qty" data-id="${item.id}">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn inc-qty" data-id="${item.id}">+</button>
                    </div>
                    <span class="cart-item-remove remove-btn" data-id="${item.id}">Remove</span>
                </div>
            </div>
        `;
        container.appendChild(itemRow);
    });

    // Add list event handlers
    container.querySelectorAll('.dec-qty').forEach(btn => {
        btn.addEventListener('click', () => {
            const itemId = btn.getAttribute('data-id');
            const match = cart.find(i => i.id === itemId);
            if (match) updateCartQuantity(itemId, match.quantity - 1);
        });
    });

    container.querySelectorAll('.inc-qty').forEach(btn => {
        btn.addEventListener('click', () => {
            const itemId = btn.getAttribute('data-id');
            const match = cart.find(i => i.id === itemId);
            if (match) updateCartQuantity(itemId, match.quantity + 1);
        });
    });

    container.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const itemId = btn.getAttribute('data-id');
            removeCartItem(itemId);
        });
    });

    // Subtotal values
    subtotalEl.textContent = `${subtotal.toFixed(2)}`;
    taxEl.textContent = `${tax.toFixed(2)}`;
    totalEl.textContent = `${finalTotal.toFixed(2)}`;
}

// --- Quick View Modal ---
function openQuickView(productId) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('quick-view-modal');
    const content = document.getElementById('modal-body-content');
    if (!modal || !content) return;

    const ratingStars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
    
    // Build specs HTML
    let specsHtml = '';
    for (const [key, value] of Object.entries(product.specs)) {
        specsHtml += `<li><strong>${key}:</strong> ${value}</li>`;
    }

    content.innerHTML = `
        <div class="modal-grid">
            <div class="modal-image-panel">
                ${product.svg}
            </div>
            <div class="modal-info-panel">
                <span class="product-cat">${product.category}</span>
                <h3>${product.title}</h3>
                <div class="modal-meta-row">
                    <div class="product-rating" style="margin-bottom:0;">
                        <span>${ratingStars}</span>
                        <span class="rate-count">(${product.reviewsCount} reviews)</span>
                    </div>
                    <span class="stock-status" style="color: var(--success); font-weight: 600;">✓ In Stock (Austin Service Center)</span>
                </div>
                <p class="modal-desc">${product.description}</p>
                <ul class="modal-specs-list">
                    ${specsHtml}
                </ul>
                <div class="modal-footer">
                    <span class="product-card-price" style="font-size:1.6rem;">${product.price.toFixed(2)}</span>
                    <button class="btn btn-primary add-from-modal" data-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        </div>
    `;

    // Modal Add Button event listener
    content.querySelector('.add-from-modal').addEventListener('click', () => {
        addProductToCart(product.id);
        closeModal();
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Lock background scroll
}

function closeModal() {
    const modal = document.getElementById('quick-view-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// --- Cart Drawer Controls ---
function openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (!drawer) return;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

// --- Toast Messaging ---
function showToast(msg) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    if (!toast || !msgEl) return;

    msgEl.textContent = msg;
    toast.classList.add('show');

    // Remove after 3.5s
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

// --- Event Listeners Setup ---
function setupEventListeners() {
    // Theme Toggle
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }

    // Cart Drawer Toggle
    const cartToggle = document.getElementById('cart-toggle');
    if (cartToggle) {
        cartToggle.addEventListener('click', openCartDrawer);
    }
    const cartClose = document.getElementById('cart-drawer-close');
    if (cartClose) {
        cartClose.addEventListener('click', closeCartDrawer);
    }
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartDrawer);
    }

    // Modal Overlay click to close
    const modalOverlay = document.getElementById('modal-overlay');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }
    const modalClose = document.getElementById('modal-close');
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Escape Key listener for drawer & modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeCartDrawer();
            closeMobileMenu();
        }
    });

    // Mobile Menu Handlers
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
    const mobileNavClose = document.getElementById('mobile-nav-close');
    
    if (mobileMenuToggle && mobileNavOverlay && mobileNavClose) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileNavOverlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        });

        const closeMobileMenu = () => {
            mobileNavOverlay.classList.remove('open');
            document.body.style.overflow = '';
        };

        mobileNavClose.addEventListener('click', closeMobileMenu);
        mobileNavOverlay.addEventListener('click', (e) => {
            if (e.target === mobileNavOverlay) closeMobileMenu();
        });

        // Close mobile nav on links clicked
        mobileNavOverlay.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    // Product Category Filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategoryFilter = btn.getAttribute('data-filter');
            renderProducts();
        });
    });

    // Inline Department links (Categories Cards / Footer links)
    const categoryLinks = document.querySelectorAll('.category-link, .footer-dept-link');
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const filterValue = link.getAttribute('data-filter');
            
            // Set filter button active state
            filterButtons.forEach(btn => {
                if (btn.getAttribute('data-filter') === filterValue) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });

            activeCategoryFilter = filterValue;
            renderProducts();
        });
    });

    // Product Catalog Delegation (Add to cart & Quick View)
    const productsGrid = document.getElementById('products-grid-container');
    if (productsGrid) {
        productsGrid.addEventListener('click', (e) => {
            const quickAddBtn = e.target.closest('.quick-add-btn');
            const quickViewBtn = e.target.closest('.quick-view-btn');
            const cardAddBtn = e.target.closest('.product-card-add-btn');

            if (quickAddBtn) {
                const prodId = quickAddBtn.getAttribute('data-id');
                addProductToCart(prodId);
            } else if (quickViewBtn) {
                const prodId = quickViewBtn.getAttribute('data-id');
                openQuickView(prodId);
            } else if (cardAddBtn) {
                const prodId = cardAddBtn.getAttribute('data-id');
                addProductToCart(prodId);
            }
        });
    }

    // Toolkit Builder button
    const toolkitCartBtn = document.getElementById('add-toolkit-to-cart');
    if (toolkitCartBtn) {
        toolkitCartBtn.addEventListener('click', addToolkitToCart);
    }

    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const total = subtotal * 1.08;
            
            alert(`🔒 STARVISION SECURE CHECKOUT 🔒\n\nOrder of ${cart.length} item(s) totaling ${total.toFixed(2)} (Tax Included) has been simulated successfully!\n\nThank you for choosing StarVision Tech.`);
            
            // Reset cart
            cart = [];
            saveCart();
            updateCartDOM();
            closeCartDrawer();
            showToast("Order placed successfully! Checkout complete.");
        });
    }

    // Newsletter Validation
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            const feedback = document.getElementById('newsletter-validation');
            if (!emailInput || !feedback) return;

            const emailVal = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailVal) {
                feedback.className = 'validation-message error';
                feedback.textContent = '❌ Please enter an email address.';
            } else if (!emailRegex.test(emailVal)) {
                feedback.className = 'validation-message error';
                feedback.textContent = '❌ Please enter a valid email address.';
            } else {
                feedback.className = 'validation-message success';
                feedback.textContent = '⚡ Welcome! We\'ve sent your 15% discount code to your email.';
                emailInput.value = '';
                
                // Clear success message after 5 seconds
                setTimeout(() => {
                    feedback.textContent = '';
                }, 5000);
            }
        });
    }

    // Support Ticket Form Validation & Submission
    const supportForm = document.getElementById('support-form');
    if (supportForm) {
        supportForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById('ticket-name');
            const emailInput = document.getElementById('ticket-email');
            const serviceSelect = document.getElementById('ticket-service');
            const messageInput = document.getElementById('ticket-message');

            const nameError = document.getElementById('name-error');
            const emailError = document.getElementById('email-error');
            const serviceError = document.getElementById('service-error');
            const messageError = document.getElementById('message-error');

            // Reset error messages
            nameError.textContent = '';
            emailError.textContent = '';
            serviceError.textContent = '';
            messageError.textContent = '';

            let isValid = true;

            // Validate Name
            if (!nameInput.value.trim()) {
                nameError.textContent = '❌ Name is required.';
                isValid = false;
            }

            // Validate Email
            const emailVal = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailVal) {
                emailError.textContent = '❌ Email is required.';
                isValid = false;
            } else if (!emailRegex.test(emailVal)) {
                emailError.textContent = '❌ Please enter a valid email.';
                isValid = false;
            }

            // Validate Service Select
            if (!serviceSelect.value) {
                serviceError.textContent = '❌ Please select a service type.';
                isValid = false;
            }

            // Validate Message
            if (!messageInput.value.trim()) {
                messageError.textContent = '❌ Please describe your issue or requirement.';
                isValid = false;
            }

            if (isValid) {
                const submitBtn = supportForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn ? submitBtn.textContent : 'Submit Request';
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Transmitting Ticket...';
                }

                const prioritySelect = document.getElementById('ticket-priority');
                const nameVal = nameInput.value.trim();
                const serviceVal = serviceSelect.options[serviceSelect.selectedIndex].text;
                const priorityVal = prioritySelect ? prioritySelect.options[prioritySelect.selectedIndex].text : 'Medium';
                const messageVal = messageInput.value.trim();

                const payload = {
                    name: nameVal,
                    email: emailVal,
                    service: serviceVal,
                    priority: priorityVal,
                    message: messageVal,
                    _subject: `[StarVision Ticket] ${serviceVal} - ${nameVal}`,
                    _template: 'table',
                    _captcha: 'false'
                };

                fetch('https://formsubmit.co/ajax/manithirusmt777@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                })
                .then(res => {
                    if (!res.ok) throw new Error(`Server returned HTTP ${res.status}`);
                    return res.json();
                })
                .then(data => {
                    showToast("Ticket sent to manithirusmt777@gmail.com!");
                    alert(`✉️ TICKET SUBMITTED SUCCESSFULLY!\n\nYour ticket has been delivered directly to technical dispatch at manithirusmt777@gmail.com.\n\nOur team will review your specifications and contact you at ${emailVal} within 2 hours.\n\nThank you for choosing StarVision Tech.`);
                    supportForm.reset();
                })
                .catch(err => {
                    console.warn('Direct transmission failed, triggering mailto fallback:', err);
                    const mailtoUrl = `mailto:manithirusmt777@gmail.com?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(
                        `Client Name: ${nameVal}\nEmail Address: ${emailVal}\nRequested Service: ${serviceVal}\nPriority Level: ${priorityVal}\n\nProject Requirement / Message:\n${messageVal}`
                    )}`;
                    window.location.href = mailtoUrl;
                    showToast("Ticket prepared for manithirusmt777@gmail.com!");
                    alert(`✉️ TICKET DISPATCH READY!\n\nYour ticket was prepared for dispatch to manithirusmt777@gmail.com.\n\nPlease confirm 'Send' in your mail application to complete delivery.`);
                    supportForm.reset();
                })
                .finally(() => {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = originalBtnText;
                    }
                });
            }
        });
    }
}

// --- Typewriter Effect ---
function initTypewriter() {
    const element = document.getElementById('typing-text');
    if (!element) return;

    const words = [
        "IT & Security Services",
        "CCTV Security Setups",
        "Access Control & Biometrics",
        "Computer Hardware Supplies",
        "Managed Network Solutions",
        "Web & Software Development"
    ];
    
    let wordIndex = 0;
    let charIndex = words[wordIndex].length; // Start with the existing title fully typed
    let isDeleting = true;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Delete characters
            element.textContent = currentWord.substring(0, charIndex);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Add characters
            element.textContent = currentWord.substring(0, charIndex);
            charIndex++;
            typingSpeed = 100;
        }

        // Deletion complete
        if (!isDeleting && charIndex > currentWord.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at full word
        } else if (isDeleting && charIndex < 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            charIndex = 0;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    // Start typewriter logic (initially wait before starting deletion)
    setTimeout(type, 2000);
}

// --- Capabilities Carousel Slider (One Item Per Page) ---
function initCapabilitiesCarousel() {
    const track = document.getElementById('capabilities-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dotsContainer = document.getElementById('capabilities-dots');
    
    if (!track || !prevBtn || !nextBtn || !dotsContainer) return;
    
    const cards = track.querySelectorAll('.category-card');
    const dots = dotsContainer.querySelectorAll('.dot');
    const slideCount = cards.length;
    let currentIndex = 0;
    let autoplayInterval;
    
    function updateSlider() {
        // Move track
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update dots active class
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % slideCount;
        updateSlider();
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + slideCount) % slideCount;
        updateSlider();
    }
    
    function goToSlide(index) {
        currentIndex = index;
        updateSlider();
    }
    
    // Event listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoplay();
    });
    
    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoplay();
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoplay();
        });
    });
    
    // Autoplay Timer
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
    
    function resetAutoplay() {
        stopAutoplay();
        startAutoplay();
    }
    
    // Autoplay pause on hover
    const carouselElement = document.getElementById('capabilities-carousel');
    if (carouselElement) {
        carouselElement.addEventListener('mouseenter', stopAutoplay);
        carouselElement.addEventListener('mouseleave', startAutoplay);
    }
    
    // Start initial autoplay
    startAutoplay();
}
