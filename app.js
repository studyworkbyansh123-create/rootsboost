// app.js

// Mock Data
const rawMaterials = [
    { id: 'rm1', name: 'Amla Powder', quantity: '100g', price: 150, image: 'images/amla_tree.png', image2: 'images/amla_powder.png' },
    { id: 'rm2', name: 'Retha Powder', quantity: '100g', price: 120, image: 'images/reetha_tree.png', image2: 'images/reetha_nuts.png' },
    { id: 'rm3', name: 'Shikakai Powder', quantity: '100g', price: 130, image: 'images/shikakai_plant.png', image2: 'images/shikakai_pods.png' },
    { id: 'rm4', name: 'Curry Leaves Powder', quantity: '50g', price: 90, image: 'images/curry_tree.png', image2: 'images/curry_leaves.png' },
    { id: 'rm5', name: 'Hibiscus Powder', quantity: '100g', price: 180, image: 'images/hibiscus_flower.png', image2: 'images/hibiscus_leaves.png' },
    { id: 'rm6', name: 'Neem Powder', quantity: '100g', price: 110, image: 'images/neem_tree.png', image2: 'images/neem_leaves.png' },
    { id: 'rm7', name: 'Moringa Powder', quantity: '100g', price: 200, image: 'images/moringa_tree.png', image2: 'images/moringa_pods.png' },
    { id: 'rm8', name: 'Rose Powder', quantity: '100g', price: 250, image: 'images/rose_plant.png', image2: 'images/rose_petals.png' }
];

const homeMadeProducts = [
    { id: 'hm1', name: 'Herbal Roots Boost Shampoo', quantity: '200ml', price: 350, image: 'images/shampoo_wash.png', image2: 'images/img_15.jpg' },
    { id: 'hm2', name: 'Herbal Roots Boost Oil', quantity: '100ml', price: 250, image: 'images/img_0.jpg', image2: 'images/img_20.jpg' },
    { id: 'hm3', name: 'Herbal Mehndi Hair Paste', quantity: '150g', price: 180, image: 'images/img_21.jpg', image2: 'images/neem_leaves.png' },
    { id: 'hm4', name: 'Herbal Glowing Face Mask', quantity: '100g', price: 220, image: 'images/img_7.jpg', image2: 'images/rose_petals.png' }
];

function getProductById(id) {
    return rawMaterials.find(p => p.id === id) || homeMadeProducts.find(p => p.id === id);
}

// State
let state = {
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    user: JSON.parse(localStorage.getItem('user')) || null,
    wishlist: JSON.parse(localStorage.getItem('wishlist')) || []
};

function saveState() {
    localStorage.setItem('cart', JSON.stringify(state.cart));
    localStorage.setItem('user', JSON.stringify(state.user));
    localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
    updateCartCount();
}

// Router
const routes = {
    'home': renderHome,
    'about': renderAbout,
    'user': renderUser,
    'raw-material': renderRawMaterials,
    'home-made': renderHomeMade,
    'cart': renderCart,
    'checkout-address': renderCheckoutAddress,
    'checkout-payment': renderCheckoutPayment,
    'order-success': renderOrderSuccess
};

function navigateTo(route) {
    const container = document.getElementById('app-container');
    container.style.opacity = 0;
    
    setTimeout(() => {
        container.innerHTML = '';
        if (routes[route]) {
            routes[route](container);
        } else {
            renderHome(container);
        }
        container.style.opacity = 1;
        window.scrollTo(0, 0);
    }, 200);

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.route === route) {
            link.classList.add('active');
        }
    });
}

// View Renderers
function renderHome(container) {
    container.innerHTML = `
        <div class="hero">
            <h1>Root Boost</h1>
            <h2>Herbal Care Products</h2>
            <p>Discover the power of nature with our premium, 100% organic herbal care range designed to nourish your roots naturally.</p>
            <button class="btn" onclick="navigateTo('home-made')">Shop Now</button>
        </div>
        
        <section style="margin-top: 4rem;">
            <h2 style="text-align:center; margin-bottom: 2rem;">Product Gallery</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; justify-content: center; padding-bottom: 1rem;">
                <img src="images/amla_tree.png" alt="Amla" style="border-radius: 10px; width: 100%; height: 250px; object-fit: cover;">
                <img src="images/reetha_tree.png" alt="Reetha" style="border-radius: 10px; width: 100%; height: 250px; object-fit: cover;">
                <img src="images/shikakai_plant.png" alt="Shikakai" style="border-radius: 10px; width: 100%; height: 250px; object-fit: cover;">
                <img src="images/curry_tree.png" alt="Curry Leaves" style="border-radius: 10px; width: 100%; height: 250px; object-fit: cover;">
                <img src="images/hibiscus_flower.png" alt="Hibiscus" style="border-radius: 10px; width: 100%; height: 250px; object-fit: cover;">
                <img src="images/moringa_tree.png" alt="Moringa" style="border-radius: 10px; width: 100%; height: 250px; object-fit: cover;">
                <img src="images/neem_tree.png" alt="Neem" style="border-radius: 10px; width: 100%; height: 250px; object-fit: cover;">
            </div>
        </section>

        <section style="text-align:center; margin-top: 4rem; background: var(--card-bg); padding: 3rem 1rem; border-radius: 15px;">
            <h2>Why Choose Us?</h2>
            <div style="display: flex; justify-content: center; gap: 2rem; margin-top: 2rem; flex-wrap: wrap;">
                <div style="max-width: 250px;">
                    <i class="fas fa-leaf" style="font-size: 2.5rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
                    <h3>100% Organic</h3>
                    <p style="color: #666; margin-top: 0.5rem;">Directly sourced from nature with zero harmful chemicals.</p>
                </div>
                <div style="max-width: 250px;">
                    <i class="fas fa-hands-washing" style="font-size: 2.5rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
                    <h3>Handmade Blends</h3>
                    <p style="color: #666; margin-top: 0.5rem;">Carefully crafted handmade formulas for better results.</p>
                </div>
                <div style="max-width: 250px;">
                    <i class="fas fa-truck-fast" style="font-size: 2.5rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
                    <h3>Fast Delivery</h3>
                    <p style="color: #666; margin-top: 0.5rem;">Reliable and quick delivery directly to your doorstep.</p>
                </div>
            </div>
        </section>

        <section style="margin-top: 4rem;">
            <h2 style="text-align:center; margin-bottom: 2rem;">Customer Reviews</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
                <div style="background: var(--card-bg); padding: 1.5rem; border-radius: 10px; box-shadow: var(--shadow);">
                    <div style="color: var(--accent-color); margin-bottom: 0.5rem;"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
                    <p>"The Amla powder is incredibly pure! It made my hair so soft."</p>
                    <h4 style="margin-top: 1rem;">- Sneha</h4>
                </div>
                <div style="background: var(--card-bg); padding: 1.5rem; border-radius: 10px; box-shadow: var(--shadow);">
                    <div style="color: var(--accent-color); margin-bottom: 0.5rem;"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i></div>
                    <p>"Love the handmade shampoo. Highly recommend Root Boost!"</p>
                    <h4 style="margin-top: 1rem;">- Rahul</h4>
                </div>
            </div>
            <div style="text-align: center; margin-top: 2rem;">
                <button class="btn btn-secondary" onclick="alert('Review submission coming soon!')">Write a Review</button>
            </div>
        </section>

        <section style="margin-top: 4rem; padding-bottom: 2rem;">
            <h2 style="text-align:center; margin-bottom: 2rem;">Frequently Asked Questions (FAQ)</h2>
            <div style="max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: 1rem;">
                <div style="background: var(--card-bg); padding: 1.5rem; border-radius: 10px; border-left: 4px solid var(--primary-color); box-shadow: var(--shadow);">
                    <h4>Are your products 100% natural?</h4>
                    <p style="margin-top: 0.5rem; color: #666;">Yes, all our raw materials and home made products are made from 100% natural and organic ingredients.</p>
                </div>
                <div style="background: var(--card-bg); padding: 1.5rem; border-radius: 10px; border-left: 4px solid var(--primary-color); box-shadow: var(--shadow);">
                    <h4>Do you offer Cash on Delivery?</h4>
                    <p style="margin-top: 0.5rem; color: #666;">Yes, we offer Cash on Delivery as well as QR Code payments.</p>
                </div>
                <div style="background: var(--card-bg); padding: 1.5rem; border-radius: 10px; border-left: 4px solid var(--primary-color); box-shadow: var(--shadow);">
                    <h4>How long does delivery take?</h4>
                    <p style="margin-top: 0.5rem; color: #666;">Standard delivery takes 3-5 business days depending on your location.</p>
                </div>
            </div>
        </section>
    `;
}

function renderAbout(container) {
    container.innerHTML = `
        <h2>About Root Boost</h2>
        <p style="margin-top: 1rem; color: #555; max-width: 800px;">Root Boost Herbal Care Products is dedicated to providing high-quality, natural solutions for personal care. Our journey started with a simple belief: nature holds the best secrets for health and beauty. We specialize in raw herbal powders and handmade formulations free from harsh chemicals.</p>
    `;
}

function renderHomeMade(container) {
    let html = `<h2>Home Made Products</h2><div class="products-grid">`;
    
    homeMadeProducts.forEach(product => {
        const isLiked = state.wishlist.includes(product.id);
        html += `
            <div class="product-card">
                <button class="like-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike('${product.id}', this)">
                    <i class="fas fa-heart"></i>
                </button>
                <div style="display:flex; gap:0.5rem; justify-content:center;">
                    <img src="${product.image}" alt="${product.name} Image 1" class="product-image" style="width: ${product.image2 ? '48%' : '100%'};">
                    ${product.image2 ? `<img src="${product.image2}" alt="${product.name} Image 2" class="product-image" style="width: 48%;">` : ''}
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-qty">Qty: ${product.quantity}</p>
                    <p class="product-price">₹${product.price}</p>
                </div>
                <div class="product-actions">
                    <button class="btn btn-cart" onclick="addToCart('${product.id}')">Add to Cart</button>
                    <button class="btn btn-buy" onclick="buyNow('${product.id}')">Buy Now</button>
                </div>
            </div>
        `;
    });
    
    html += `</div>`;
    container.innerHTML = html;
}

function renderRawMaterials(container) {
    let html = `<h2>Raw Materials</h2><div class="products-grid">`;
    
    rawMaterials.forEach(product => {
        const isLiked = state.wishlist.includes(product.id);
        html += `
            <div class="product-card">
                <button class="like-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike('${product.id}', this)">
                    <i class="fas fa-heart"></i>
                </button>
                <div style="display:flex; gap:0.5rem; justify-content:center;">
                    <img src="${product.image}" alt="${product.name} Tree" class="product-image" style="width: ${product.image2 ? '48%' : '100%'};">
                    ${product.image2 ? `<img src="${product.image2}" alt="${product.name} Fruit" class="product-image" style="width: 48%;">` : ''}
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-qty">Qty: ${product.quantity}</p>
                    <p class="product-price">₹${product.price}</p>
                </div>
                <div class="product-actions">
                    <button class="btn btn-cart" onclick="addToCart('${product.id}')">Add to Cart</button>
                    <button class="btn btn-buy" onclick="buyNow('${product.id}')">Buy Now</button>
                </div>
            </div>
        `;
    });
    
    html += `</div>`;
    container.innerHTML = html;
}

window.toggleLike = function(productId, btnElement) {
    if (!state.user) {
        alert("Please login to manage wishlist");
        navigateTo('user');
        return;
    }
    const index = state.wishlist.indexOf(productId);
    if (index > -1) {
        state.wishlist.splice(index, 1);
        btnElement.classList.remove('liked');
    } else {
        state.wishlist.push(productId);
        btnElement.classList.add('liked');
    }
    saveState();
}

window.addToCart = function(productId) {
    const product = getProductById(productId);
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        state.cart.push({ ...product, qty: 1 });
    }
    saveState();
    alert(`${product.name} added to cart!`);
}

window.buyNow = function(productId) {
    const product = getProductById(productId);
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        state.cart.push({ ...product, qty: 1 });
    }
    saveState();
    
    navigateTo('checkout-address');
}

function updateCartCount() {
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-count').innerText = count;
}

function renderCart(container) {
    if (state.cart.length === 0) {
        container.innerHTML = `<h2>Your Cart</h2><p style="margin-top:1rem;">Your cart is empty.</p><br><button class="btn" onclick="navigateTo('raw-material')">Continue Shopping</button>`;
        return;
    }

    let html = `<h2>Your Cart</h2><div style="margin-top: 2rem; max-width: 800px;">`;
    let total = 0;

    state.cart.forEach((item, index) => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        html += `
            <div class="cart-item">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px;">
                    <div>
                        <h4>${item.name}</h4>
                        <p style="color: #666; font-size: 0.9rem;">₹${item.price} x ${item.qty}</p>
                    </div>
                </div>
                <div>
                    <strong>₹${itemTotal}</strong>
                    <button onclick="removeFromCart(${index})" style="margin-left: 1rem; color: red; background: none; border: none; cursor: pointer;"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
    });

    html += `
        <div class="cart-total">Total: ₹${total}</div>
        <div style="text-align: right; margin-top: 1rem;">
            <button class="btn" onclick="navigateTo('checkout-address')">Proceed to Address</button>
        </div>
    </div>`;
    container.innerHTML = html;
}

window.removeFromCart = function(index) {
    state.cart.splice(index, 1);
    saveState();
    navigateTo('cart');
}

// User Profile / Auth
function renderUser(container) {
    if (state.user) {
        renderDashboard(container);
    } else {
        renderAuth(container);
    }
}

function renderAuth(container) {
    container.innerHTML = `
        <div class="form-container">
            <div style="display:flex; margin-bottom: 2rem; border-bottom: 2px solid #eee;">
                <button id="tab-login" style="flex:1; padding: 1rem; background:none; border:none; border-bottom: 2px solid var(--primary-color); font-weight:bold; cursor:pointer;" onclick="toggleAuthTab('login')">Login</button>
                <button id="tab-register" style="flex:1; padding: 1rem; background:none; border:none; cursor:pointer;" onclick="toggleAuthTab('register')">Register</button>
            </div>
            
            <div id="auth-form-content">
                <form id="login-form" onsubmit="handleLogin(event)">
                    <h2>Login</h2>
                    <div class="form-group" style="margin-top:1rem;">
                        <label>Email</label>
                        <input type="email" required id="login-email" value="user@example.com">
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" required id="login-pass" value="password123">
                    </div>
                    <button type="submit" class="btn" style="width: 100%;">Login</button>
                </form>
            </div>
        </div>
    `;
}

window.toggleAuthTab = function(tab) {
    const content = document.getElementById('auth-form-content');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');

    if (tab === 'register') {
        tabLogin.style.borderBottom = 'none';
        tabLogin.style.fontWeight = 'normal';
        
        tabRegister.style.borderBottom = '2px solid var(--primary-color)';
        tabRegister.style.fontWeight = 'bold';

        content.innerHTML = `
            <form id="register-form" onsubmit="handleRegister(event)">
                <h2>Register</h2>
                <div class="form-group" style="margin-top:1rem;">
                    <label>Full Name</label>
                    <input type="text" required id="reg-name">
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" required id="reg-email">
                </div>
                <div class="form-group">
                    <label>Contact Number</label>
                    <input type="tel" required id="reg-contact">
                </div>
                <div class="form-group">
                    <label>Address</label>
                    <input type="text" required id="reg-address">
                </div>
                <div style="display:flex; gap:1rem;">
                    <div class="form-group" style="flex:1;">
                        <label>City</label>
                        <input type="text" required id="reg-city">
                    </div>
                    <div class="form-group" style="flex:1;">
                        <label>State</label>
                        <input type="text" required id="reg-state">
                    </div>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" required id="reg-pass">
                </div>
                <button type="submit" class="btn" style="width: 100%;">Register</button>
            </form>
        `;
    } else {
        renderAuth(document.getElementById('app-container'));
    }
}

window.handleLogin = function(e) {
    e.preventDefault();
    // Mock login
    state.user = {
        name: "Test User",
        email: document.getElementById('login-email').value,
        contact: "+91 9876543210",
        address: "123 Green Street",
        city: "Mumbai",
        state: "Maharashtra",
        image: "https://ui-avatars.com/api/?name=Test+User&background=2c5530&color=fff",
        orders: []
    };
    saveState();
    navigateTo('user');
}

window.handleRegister = function(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    state.user = {
        name: name,
        email: document.getElementById('reg-email').value,
        contact: document.getElementById('reg-contact').value,
        address: document.getElementById('reg-address').value,
        city: document.getElementById('reg-city').value,
        state: document.getElementById('reg-state').value,
        image: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=2c5530&color=fff`,
        orders: []
    };
    saveState();
    alert("Registration successful!");
    navigateTo('user');
}

function renderDashboard(container) {
    let wishlistHtml = '';
    if (state.wishlist.length === 0) {
        wishlistHtml = '<p>Your wishlist is empty.</p>';
    } else {
        const wishlistedItems = state.wishlist.map(id => getProductById(id)).filter(Boolean);
        wishlistHtml = `<ul style="list-style:none;">`;
        wishlistedItems.forEach(item => {
            wishlistHtml += `<li style="padding: 0.5rem 0; border-bottom: 1px solid #eee; display:flex; justify-content:space-between;">
                <span>${item.name}</span>
                <strong>₹${item.price}</strong>
            </li>`;
        });
        wishlistHtml += `</ul>`;
    }

    let ordersHtml = '';
    if (!state.user.orders || state.user.orders.length === 0) {
        ordersHtml = '<p>No orders yet.</p>';
    } else {
        ordersHtml = `<ul style="list-style:none;">`;
        state.user.orders.forEach((order, idx) => {
            ordersHtml += `<li style="padding: 0.5rem 0; border-bottom: 1px solid #eee;">
                <div style="font-weight:bold;">Order #${idx+1} - ${new Date(order.date).toLocaleDateString()}</div>
                <div>Status: <span style="color:var(--primary-color)">${order.status}</span></div>
                <div>Total: ₹${order.total}</div>
            </li>`;
        });
        ordersHtml += `</ul>`;
    }

    container.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 2rem;">
            <h2>User Dashboard</h2>
            <button class="btn btn-secondary" onclick="logout()">Logout</button>
        </div>
        
        <div class="profile-header">
            <img src="${state.user.image}" alt="Profile" class="profile-img">
            <div class="profile-details">
                <h2>${state.user.name}</h2>
                <p><i class="fas fa-envelope" style="width:20px;color:var(--primary-color);"></i> ${state.user.email}</p>
                <p><i class="fas fa-phone" style="width:20px;color:var(--primary-color);"></i> ${state.user.contact}</p>
                <p><i class="fas fa-map-marker-alt" style="width:20px;color:var(--primary-color);"></i> ${state.user.address}, ${state.user.city}, ${state.user.state}</p>
            </div>
        </div>

        <div class="dashboard-sections">
            <div class="dashboard-card">
                <h3>Wishlist</h3>
                ${wishlistHtml}
            </div>
            <div class="dashboard-card">
                <h3>Ordered Products</h3>
                ${ordersHtml}
            </div>
        </div>
    `;
}

window.logout = function() {
    state.user = null;
    state.wishlist = [];
    saveState();
    navigateTo('home');
}

// Checkout Flow
function renderCheckoutAddress(container) {
    const defaultName = state.user ? state.user.name : '';
    const defaultAddress = state.user ? state.user.address : '';
    const defaultCity = state.user ? state.user.city : '';
    const defaultState = state.user ? state.user.state : '';
    const defaultContact = state.user ? state.user.contact : '';
    
    container.innerHTML = `
        <div class="form-container">
            <h2>Shipping Address</h2>
            <form onsubmit="proceedToPayment(event)" style="margin-top: 1.5rem;">
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" required value="${defaultName}" id="ship-name">
                </div>
                <div class="form-group">
                    <label>Address</label>
                    <input type="text" required value="${defaultAddress}" id="ship-address">
                </div>
                <div style="display:flex; gap:1rem;">
                    <div class="form-group" style="flex:1;">
                        <label>City</label>
                        <input type="text" required value="${defaultCity}" id="ship-city">
                    </div>
                    <div class="form-group" style="flex:1;">
                        <label>State</label>
                        <input type="text" required value="${defaultState}" id="ship-state">
                    </div>
                </div>
                <div class="form-group">
                    <label>Contact Number</label>
                    <input type="tel" required value="${defaultContact}" id="ship-contact">
                </div>
                <button type="submit" class="btn" style="width: 100%;">Proceed to Pay</button>
            </form>
        </div>
    `;
}

window.proceedToPayment = function(e) {
    e.preventDefault();
    // Optional: update user details if changed during checkout
    navigateTo('checkout-payment');
}

function renderCheckoutPayment(container) {
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    container.innerHTML = `
        <div class="form-container">
            <h2>Payment Options</h2>
            <p style="margin: 1rem 0; font-size: 1.2rem;">Total Amount: <strong>₹${total}</strong></p>
            
            <form onsubmit="placeOrder(event)">
                <div class="form-group" style="margin-top: 2rem;">
                    <label style="display: flex; align-items: center; gap: 10px; cursor: pointer; padding: 1rem; border: 1px solid #ddd; border-radius: 8px;">
                        <input type="radio" name="payment" value="cod" required checked>
                        <span>Cash on Delivery (COD)</span>
                    </label>
                </div>
                
                <div class="form-group">
                    <label style="display: flex; align-items: center; gap: 10px; cursor: pointer; padding: 1rem; border: 1px solid #ddd; border-radius: 8px;">
                        <input type="radio" name="payment" value="qr">
                        <span>Pay via QR Code</span>
                    </label>
                </div>
                
                <div id="qr-section" style="display:none; text-align:center; padding: 1rem;">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=rootboost@upi&pn=Root+Boost&am=${total}" alt="QR Code">
                    <p style="margin-top: 0.5rem; color: #666;">Scan to pay ₹${total}</p>
                </div>
                
                <button type="submit" class="btn" style="width: 100%; margin-top: 1rem;">Confirm Order</button>
            </form>
        </div>
    `;

    // Add event listener to show QR code
    const radios = container.querySelectorAll('input[name="payment"]');
    const qrSection = container.querySelector('#qr-section');
    radios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'qr') {
                qrSection.style.display = 'block';
            } else {
                qrSection.style.display = 'none';
            }
        });
    });
}

window.placeOrder = function(e) {
    e.preventDefault();
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    const newOrder = {
        date: new Date().toISOString(),
        items: [...state.cart],
        total: total,
        method: paymentMethod,
        status: 'Processing'
    };
    
    if (state.user) {
        if (!state.user.orders) state.user.orders = [];
        state.user.orders.push(newOrder);
    }
    
    // Clear cart
    state.cart = [];
    saveState();
    
    navigateTo('order-success');
}

function renderOrderSuccess(container) {
    container.innerHTML = `
        <div style="text-align:center; padding: 5rem 0; animation: fadeIn 0.5s ease-in-out;">
            <i class="fas fa-check-circle" style="font-size: 5rem; color: var(--primary-color); margin-bottom: 1.5rem;"></i>
            <h2>Order Placed Successfully!</h2>
            <p style="margin: 1rem 0; color: #666;">Thank you for shopping with Root Boost Herbal Care Products.</p>
            <p style="margin-bottom: 2rem;">Your order is being processed.</p>
            <button class="btn" onclick="navigateTo('user')">View Dashboard</button>
            <button class="btn btn-secondary" onclick="navigateTo('raw-material')" style="margin-left: 1rem;">Continue Shopping</button>
        </div>
    `;
}

// Event Listeners
window.navigateTo = navigateTo; // expose to window for inline handlers

document.addEventListener('DOMContentLoaded', () => {
    // Navigation clicks
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            // Check if it's dropdown toggle, don't navigate on the toggle itself unless it has a data-route
            if(link.parentElement.classList.contains('dropdown') && !link.dataset.route) {
                e.preventDefault();
                return;
            }
            if (link.dataset.route) {
                e.preventDefault();
                navigateTo(link.dataset.route);
                
                // close mobile menu if open
                const navMenu = document.querySelector('.nav-menu');
                const hamburger = document.querySelector('.hamburger');
                if(navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });

    // Handle Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if(hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Initialize Cart Count
    updateCartCount();

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const currentTheme = localStorage.getItem('theme') || 'light';
        if (currentTheme === 'dark') {
            document.body.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
        
        themeToggle.addEventListener('click', () => {
            if (document.body.getAttribute('data-theme') === 'dark') {
                document.body.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            } else {
                document.body.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        });
    }

    // Initial Route
    navigateTo('home');
});
