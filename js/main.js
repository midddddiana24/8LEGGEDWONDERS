/* ============================================
   MAIN JAVASCRIPT - 8 Legged Wonders
   Premium Interactions & Performance
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
    initializeNavigation();
    initializeScrollAnimations();
    initializeInteractions();
    initializeSmoothScroll();
    createModals();
    updateCartCount();
});

/* ============ NAVIGATION INITIALIZATION ============ */
function initializeNavigation() {
    const searchToggle = document.querySelector('.search-toggle');
    const searchBar = document.querySelector('.search-bar');
    const searchSubmit = document.querySelector('.search-submit');
    const searchInput = document.querySelector('.search-input');
    const navLinks = document.querySelectorAll('.nav-link');
    const accountToggle = document.querySelector('.account-toggle');
    const cartButton = document.querySelector('[aria-label="Shopping Cart"]');

    // Search toggle and functionality
    if (searchToggle && searchBar) {
        searchToggle.addEventListener('click', () => {
            searchBar.classList.toggle('active');
            if (searchBar.classList.contains('active')) {
                searchInput.focus();
            }
        });
    }

    // Search input - perform search on Enter key
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performGlobalSearch(searchInput.value);
            }
        });
    }

    // Search submit button
    if (searchSubmit) {
        searchSubmit.addEventListener('click', () => {
            performGlobalSearch(searchInput.value);
        });
    }

    // Navigation link active state
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Account button - open login modal
    if (accountToggle) {
        accountToggle.addEventListener('click', () => {
            openLoginModal();
        });
    }

    // Cart button - open cart modal
    if (cartButton) {
        cartButton.addEventListener('click', () => {
            openCartModal();
        });
    }

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.8)';
        }
    });
}

/* ============ MODAL MANAGEMENT SYSTEM ============ */

// Create all modal HTML elements
function createModals() {
    const modalsHTML = `
        <!-- Login Modal -->
        <div id="loginModal" class="modal" style="display: none;">
            <div class="modal-content" style="animation: slideInUp 0.3s ease;">
                <div class="modal-header">
                    <div class="modal-header-title">
                        <i class="fas fa-user-circle" style="margin-right: 12px; font-size: 28px; color: var(--primary-color);"></i>
                        <div>
                            <h2>Welcome Back</h2>
                            <p style="font-size: 12px; color: var(--text-secondary); margin: 4px 0 0 0;">Login to your 8 Legged Wonders account</p>
                        </div>
                    </div>
                    <button class="modal-close" onclick="closeLoginModal()">×</button>
                </div>
                <form id="loginForm" onsubmit="handleLogin(event)">
                    <div class="form-group">
                        <label for="email"><i class="fas fa-envelope" style="margin-right: 6px;"></i>Email Address</label>
                        <input type="email" id="email" name="email" placeholder="your@email.com" required>
                        <div class="form-error" style="display: none; color: var(--danger-color); font-size: 12px; margin-top: 4px;"></div>
                    </div>
                    <div class="form-group">
                        <label for="password"><i class="fas fa-lock" style="margin-right: 6px;"></i>Password</label>
                        <input type="password" id="password" name="password" placeholder="••••••••" required>
                        <div class="form-error" style="display: none; color: var(--danger-color); font-size: 12px; margin-top: 4px;"></div>
                    </div>
                    <div class="form-group checkbox-group">
                        <label style="display: flex; align-items: center; justify-content: space-between;">
                            <span style="display: flex; align-items: center; gap: 8px;">
                                <input type="checkbox" name="remember" style="width: 18px; height: 18px; cursor: pointer;"> 
                                Remember me
                            </span>
                            <a href="#" style="font-size: 12px; color: var(--primary-color);">Forgot password?</a>
                        </label>
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%; margin-bottom: 12px; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        <i class="fas fa-sign-in-alt"></i> Login to Account
                    </button>
                    <div style="text-align: center; margin: 20px 0; position: relative;">
                        <div style="border-top: 1px solid rgba(212, 175, 55, 0.2); position: relative;">
                            <span style="background: var(--card-bg); padding: 0 10px; position: relative; top: -12px; color: var(--text-secondary); font-size: 12px;">OR</span>
                        </div>
                    </div>
                    <button type="button" class="btn-secondary" onclick="toggleAuthForm()" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        <i class="fas fa-user-plus"></i> Create New Account
                    </button>
                </form>
            </div>
        </div>

        <!-- Signup Modal -->
        <div id="signupModal" class="modal" style="display: none;">
            <div class="modal-content" style="animation: slideInUp 0.3s ease;">
                <div class="modal-header">
                    <div class="modal-header-title">
                        <i class="fas fa-user-check" style="margin-right: 12px; font-size: 28px; color: var(--primary-color);"></i>
                        <div>
                            <h2>Join Our Community</h2>
                            <p style="font-size: 12px; color: var(--text-secondary); margin: 4px 0 0 0;">Create your 8 Legged Wonders account</p>
                        </div>
                    </div>
                    <button class="modal-close" onclick="closeSignupModal()">×</button>
                </div>
                <form id="signupForm" onsubmit="handleSignup(event)">
                    <div class="form-group">
                        <label for="fullname"><i class="fas fa-user" style="margin-right: 6px;"></i>Full Name</label>
                        <input type="text" id="fullname" name="fullname" placeholder="Your Full Name" required>
                        <div class="form-error" style="display: none; color: var(--danger-color); font-size: 12px; margin-top: 4px;"></div>
                    </div>
                    <div class="form-group">
                        <label for="signup-email"><i class="fas fa-envelope" style="margin-right: 6px;"></i>Email Address</label>
                        <input type="email" id="signup-email" name="email" placeholder="your@email.com" required>
                        <div class="form-error" style="display: none; color: var(--danger-color); font-size: 12px; margin-top: 4px;"></div>
                    </div>
                    <div class="form-group">
                        <label for="signup-password"><i class="fas fa-lock" style="margin-right: 6px;"></i>Password</label>
                        <input type="password" id="signup-password" name="password" placeholder="••••••••" required>
                        <div style="font-size: 11px; color: var(--text-secondary); margin-top: 4px; padding: 8px; background: rgba(212, 175, 55, 0.05); border-radius: 6px;">
                            <i class="fas fa-info-circle" style="margin-right: 4px;"></i>At least 8 characters, with uppercase and numbers
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="confirm-password"><i class="fas fa-check-circle" style="margin-right: 6px;"></i>Confirm Password</label>
                        <input type="password" id="confirm-password" name="confirmPassword" placeholder="••••••••" required>
                        <div class="form-error" style="display: none; color: var(--danger-color); font-size: 12px; margin-top: 4px;"></div>
                    </div>
                    <div class="form-group checkbox-group">
                        <label style="display: flex; align-items: flex-start; gap: 8px; font-size: 12px;">
                            <input type="checkbox" name="terms" required style="margin-top: 4px;"> 
                            <span>I agree to the <a href="#" style="color: var(--primary-color);">Terms of Service</a> and <a href="#" style="color: var(--primary-color);">Privacy Policy</a></span>
                        </label>
                    </div>
                    <button type="submit" class="btn-primary" style="width: 100%; margin-bottom: 12px; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        <i class="fas fa-user-plus"></i> Create Account
                    </button>
                    <button type="button" class="btn-secondary" onclick="toggleAuthForm()" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        <i class="fas fa-sign-in-alt"></i> Already have an account? Login
                    </button>
                </form>
            </div>
        </div>

        <!-- Shopping Cart Modal -->
        <div id="cartModal" class="modal" style="display: none;">
            <div class="modal-content" style="max-width: 650px; animation: slideInUp 0.3s ease;">
                <div class="modal-header">
                    <div class="modal-header-title">
                        <i class="fas fa-shopping-cart" style="margin-right: 12px; font-size: 28px; color: var(--accent-color);"></i>
                        <div>
                            <h2>Shopping Cart</h2>
                            <p style="font-size: 12px; color: var(--text-secondary); margin: 4px 0 0 0;" id="cartItemCount">0 items in cart</p>
                        </div>
                    </div>
                    <button class="modal-close" onclick="closeCartModal()">×</button>
                </div>
                
                <!-- Cart Items Container -->
                <div id="cartItems" style="max-height: 350px; overflow-y: auto; margin-bottom: 20px; position: relative;">
                    <div class="empty-cart-message" style="text-align: center; padding: 40px 20px;">
                        <i class="fas fa-shopping-cart" style="font-size: 48px; color: rgba(212, 175, 55, 0.2); margin-bottom: 12px; display: block;"></i>
                        <p style="color: var(--text-secondary);">Your cart is empty</p>
                        <p style="font-size: 12px; color: rgba(201, 184, 168, 0.5); margin-top: 8px;">Browse our collection and add your favorite tarantulas!</p>
                    </div>
                </div>

                <!-- Cart Summary Section -->
                <div id="cartSummary" style="border-top: 2px solid rgba(212, 175, 55, 0.3); padding: 25px; margin: 0 -40px -40px -40px; background: rgba(212, 175, 55, 0.02); border-radius: 0 0 14px 14px;">
                    <!-- Promo Code Section -->
                    <div style="margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid rgba(212, 175, 55, 0.2);">
                        <div style="display: flex; gap: 8px;">
                            <input type="text" id="promoCode" placeholder="Enter promo code" style="flex: 1; padding: 10px 12px; background: rgba(255, 255, 255, 0.05); border: 2px solid rgba(212, 175, 55, 0.2); border-radius: 8px; color: var(--text-primary); font-size: 12px;">
                            <button type="button" style="padding: 10px 16px; background: rgba(212, 175, 55, 0.2); border: 2px solid rgba(212, 175, 55, 0.3); color: var(--primary-color); border-radius: 8px; cursor: pointer; font-size: 12px; font-weight: 600; transition: all 0.3s ease;">
                                <i class="fas fa-tag"></i> Apply
                            </button>
                        </div>
                    </div>

                    <!-- Summary Details -->
                    <div style="display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; color: var(--text-secondary);">
                        <span><i class="fas fa-box" style="margin-right: 6px;"></i>Subtotal:</span>
                        <span id="subtotal" style="color: var(--text-primary); font-weight: 600;">PHP 0.00</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; color: var(--text-secondary);">
                        <span><i class="fas fa-truck" style="margin-right: 6px;"></i>Shipping:</span>
                        <span id="shipping" style="color: var(--text-primary); font-weight: 600;">PHP 0.00</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; color: var(--text-secondary);" id="taxRow" style="display: none;">
                        <span><i class="fas fa-percent" style="margin-right: 6px;"></i>Tax:</span>
                        <span id="tax" style="color: var(--text-primary); font-weight: 600;">PHP 0.00</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 18px; margin-bottom: 25px; padding-top: 12px; border-top: 2px solid rgba(212, 175, 55, 0.2); color: var(--primary-color);">
                        <span><i class="fas fa-calculator" style="margin-right: 6px;"></i>Total:</span>
                        <span id="total">PHP 0.00</span>
                    </div>

                    <!-- Checkout Buttons -->
                    <button class="btn-primary" onclick="checkoutCart()" style="width: 100%; margin-bottom: 12px; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        <i class="fas fa-lock"></i> Secure Checkout
                    </button>
                    <button class="btn-secondary" onclick="closeCartModal()" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        <i class="fas fa-arrow-left"></i> Continue Shopping
                    </button>

                    <!-- Trust Badges -->
                    <div style="display: flex; justify-content: center; gap: 12px; margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(212, 175, 55, 0.15); flex-wrap: wrap;">
                        <span style="font-size: 11px; color: var(--text-secondary); display: flex; align-items: center; gap: 4px;">
                            <i class="fas fa-lock" style="color: var(--success-color);"></i> Secure
                        </span>
                        <span style="font-size: 11px; color: var(--text-secondary); display: flex; align-items: center; gap: 4px;">
                            <i class="fas fa-undo" style="color: var(--primary-color);"></i> 30-day Returns
                        </span>
                        <span style="font-size: 11px; color: var(--text-secondary); display: flex; align-items: center; gap: 4px;">
                            <i class="fas fa-shipping-fast" style="color: var(--accent-color);"></i> Fast Shipping
                        </span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Search Results Modal -->
        <div id="searchModal" class="modal" style="display: none;">
            <div class="modal-content" style="max-width: 800px; animation: slideInUp 0.3s ease;">
                <div class="modal-header">
                    <h2>Search Results</h2>
                    <button class="modal-close" onclick="closeSearchModal()">×</button>
                </div>
                <div id="searchResults" style="max-height: 500px; overflow-y: auto;">
                    <p style="text-align: center; padding: 20px; color: #999;">No results found</p>
                </div>
            </div>
        </div>

        <style>
            .modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 10000;
            }

            .modal-content {
                background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
                border: 1px solid #8b0000;
                border-radius: 12px;
                padding: 30px;
                max-width: 500px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            }

            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 25px;
                padding-bottom: 15px;
                border-bottom: 1px solid #8b6f47;
            }

            .modal-header h2 {
                margin: 0;
                font-family: 'Cinzel', 'Playfair Display', serif;
                color: #8b0000;
                font-size: 22px;
            }

            .modal-close {
                background: none;
                border: none;
                color: #8b6f47;
                font-size: 28px;
                cursor: pointer;
                transition: color 0.3s ease;
            }

            .modal-close:hover {
                color: #8b0000;
            }

            .form-group {
                margin-bottom: 16px;
            }

            .form-group label {
                display: block;
                margin-bottom: 6px;
                color: #c9b8a8;
                font-weight: 500;
                font-family: 'Montserrat', 'Inter', sans-serif;
            }

            .form-group input {
                width: 100%;
                padding: 12px;
                background: rgba(60, 40, 23, 0.4);
                border: 1px solid #8b6f47;
                border-radius: 6px;
                color: #fff;
                font-family: 'Montserrat', 'Inter', sans-serif;
                transition: border-color 0.3s ease, box-shadow 0.3s ease;
            }

            .form-group input:focus {
                outline: none;
                border-color: #8b0000;
                box-shadow: 0 0 12px rgba(139, 0, 0, 0.3);
            }

            .form-group input::placeholder {
                color: #999;
            }

            .cart-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 12px;
                background: rgba(60, 40, 23, 0.2);
                border-left: 3px solid #8b0000;
                margin-bottom: 10px;
                border-radius: 4px;
            }

            .cart-item-info {
                flex: 1;
            }

            .cart-item-name {
                color: #fff;
                font-weight: 500;
                margin-bottom: 4px;
                font-family: 'Montserrat', 'Inter', sans-serif;
            }

            .cart-item-price {
                color: #8b6f47;
                font-size: 14px;
            }

            .cart-item-remove {
                background: rgba(139, 0, 0, 0.3);
                border: 1px solid #8b0000;
                color: #8b0000;
                padding: 6px 12px;
                border-radius: 4px;
                cursor: pointer;
                font-size: 12px;
                transition: all 0.3s ease;
            }

            .cart-item-remove:hover {
                background: #8b0000;
                color: #fff;
            }

            .search-result-item {
                padding: 12px;
                background: rgba(60, 40, 23, 0.2);
                border-left: 3px solid #8b6f47;
                margin-bottom: 10px;
                border-radius: 4px;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .search-result-item:hover {
                border-left-color: #8b0000;
                background: rgba(60, 40, 23, 0.4);
            }

            .search-result-name {
                color: #fff;
                font-weight: 500;
                margin-bottom: 4px;
                font-family: 'Cinzel', 'Playfair Display', serif;
            }

            .search-result-desc {
                color: #999;
                font-size: 13px;
                margin-bottom: 6px;
            }

            .search-result-price {
                color: #8b0000;
                font-weight: 600;
            }
        </style>
    `;

    // Only add modals if they don't already exist
    if (!document.getElementById('loginModal')) {
        const modalsContainer = document.createElement('div');
        modalsContainer.innerHTML = modalsHTML;
        document.body.appendChild(modalsContainer);
    }
}

// Login modal functions
function openLoginModal() {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    if (loginModal) {
        loginModal.style.display = 'flex';
        signupModal.style.display = 'none';
    }
}

function closeLoginModal() {
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.style.display = 'none';
    }
}

function closeSignupModal() {
    const signupModal = document.getElementById('signupModal');
    if (signupModal) {
        signupModal.style.display = 'none';
    }
}

function toggleAuthForm() {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    if (loginModal.style.display === 'flex') {
        loginModal.style.display = 'none';
        signupModal.style.display = 'flex';
    } else {
        signupModal.style.display = 'none';
        loginModal.style.display = 'flex';
    }
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Store user info in localStorage
    localStorage.setItem('user_logged_in', JSON.stringify({
        email: email,
        loginTime: new Date().toISOString()
    }));
    
    showNotification(`Welcome back, ${email.split('@')[0]}!`, 'success');
    closeLoginModal();
    document.getElementById('loginForm').reset();
}

function handleSignup(event) {
    event.preventDefault();
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    // Store user info in localStorage
    localStorage.setItem('user_logged_in', JSON.stringify({
        name: fullname,
        email: email,
        signupTime: new Date().toISOString()
    }));
    
    showNotification(`Account created successfully, ${fullname}!`, 'success');
    closeSignupModal();
    document.getElementById('signupForm').reset();
}

// Cart modal functions
function openCartModal() {
    window.location.href = 'cart.html';
}

function closeCartModal() {
    const cartModal = document.getElementById('cartModal');
    if (cartModal) {
        cartModal.style.display = 'none';
    }
}

function updateCartDisplay() {
    const cart = JSON.parse(localStorage.getItem('tarantula-cart')) || [];
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; padding: 20px; color: #999;">Your cart is empty</p>';
        document.getElementById('subtotal').textContent = 'PHP 0.00';
        document.getElementById('shipping').textContent = 'PHP 0.00';
        document.getElementById('total').textContent = 'PHP 0.00';
        return;
    }
    
    let html = '';
    let subtotal = 0;
    
    cart.forEach((item, index) => {
        const price = typeof item.price === 'string' ? parseFloat(item.price.replace('PHP ', '')) : item.price;
        subtotal += price * item.qty;
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">PHP ${price.toFixed(2)} x ${item.qty}</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = html;
    
    const shipping = subtotal > 500 ? 0 : 50;
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = `PHP ${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `PHP ${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `PHP ${total.toFixed(2)}`;
}

function removeFromCart(index) {
    const cart = JSON.parse(localStorage.getItem('tarantula-cart')) || [];
    const removedItem = cart[index];
    cart.splice(index, 1);
    localStorage.setItem('tarantula-cart', JSON.stringify(cart));
    updateCartDisplay();
    updateCartCount();
    showNotification(`${removedItem.name} removed from cart`, 'info');
}

function checkoutCart() {
    const cart = JSON.parse(localStorage.getItem('tarantula-cart')) || [];
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    showNotification('Proceeding to checkout... (Demo Mode)', 'success');
    setTimeout(() => {
        alert('Thank you for your order! In a real application, you would be redirected to a payment processor.');
        localStorage.removeItem('tarantula_cart');
        updateCartDisplay();
        updateCartCount();
        closeCartModal();
    }, 1500);
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('tarantula-cart')) || [];
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// Search functions
function performGlobalSearch(query) {
    if (!query.trim()) {
        showNotification('Please enter a search term', 'error');
        return;
    }
    
    // Sample product database for search
    const allProducts = [
        { id: 1, name: 'Pink Brazilian', scientific: 'Acanthoscurria geniculata', price: 89.99, category: 'tarantula' },
        { id: 2, name: 'Chile Rose Hair', scientific: 'Grammostola rosea', price: 49.99, category: 'tarantula' },
        { id: 3, name: 'Singapore Blue', scientific: 'Lampropelma violaceopes', price: 129.99, category: 'tarantula' },
        { id: 4, name: 'Salmon Pink Birdeater', scientific: 'Lasiodora parahybana', price: 99.99, category: 'tarantula' },
        { id: 5, name: 'Red Knee', scientific: 'Tliltocatl smithi', price: 59.99, category: 'tarantula' },
        { id: 6, name: 'Cobalt Blue', scientific: 'Omothymus violipes', price: 119.99, category: 'tarantula' },
        { id: 7, name: 'Tarantula Enclosure Kit', price: 49.99, category: 'supplies' },
        { id: 8, name: 'Feeding Mat', price: 12.99, category: 'supplies' },
        { id: 9, name: 'Humidity Spray Bottle', price: 8.99, category: 'supplies' },
        { id: 10, name: 'Substrate Mix', price: 19.99, category: 'supplies' }
    ];
    
    const results = allProducts.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        (product.scientific && product.scientific.toLowerCase().includes(query.toLowerCase()))
    );
    
    displaySearchResults(results, query);
}

function displaySearchResults(results, query) {
    const searchModal = document.getElementById('searchModal');
    const searchResults = document.getElementById('searchResults');
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #999;">
                <p>No results found for "${query}"</p>
                <p style="font-size: 12px; margin-top: 10px;">Try searching for different tarantula species or supplies</p>
            </div>
        `;
    } else {
        let html = `<p style="color: #8b6f47; margin-bottom: 15px;">Found ${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"</p>`;
        
        results.forEach(product => {
            html += `
                <div class="search-result-item" onclick="addSearchResultToCart(${product.id}, '${product.name}', ${product.price})">
                    <div class="search-result-name">${product.name}</div>
                    ${product.scientific ? `<div class="search-result-desc">${product.scientific}</div>` : ''}
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span class="search-result-price">PHP ${product.price.toFixed(2)}</span>
                        <span style="font-size: 12px; color: #8b6f47;">Click to add to cart</span>
                    </div>
                </div>
            `;
        });
        
        searchResults.innerHTML = html;
    }
    
    searchModal.style.display = 'flex';
}

function closeSearchModal() {
    const searchModal = document.getElementById('searchModal');
    if (searchModal) {
        searchModal.style.display = 'none';
    }
}

function addSearchResultToCart(id, name, price) {
    const cart = JSON.parse(localStorage.getItem('tarantula_cart')) || [];
    cart.push({ id, name, price });
    localStorage.setItem('tarantula_cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${name} added to cart!`, 'success');
    closeSearchModal();
}

// Close modals on outside click
document.addEventListener('click', (e) => {
    if (e.target.id === 'loginModal') {
        closeLoginModal();
    } else if (e.target.id === 'signupModal') {
        closeSignupModal();
    } else if (e.target.id === 'cartModal') {
        closeCartModal();
    } else if (e.target.id === 'searchModal') {
        closeSearchModal();
    }
});

// Close modals with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLoginModal();
        closeSignupModal();
        closeCartModal();
        closeSearchModal();
    }
});
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    document.querySelectorAll(
        '.fade-in-on-scroll, .slide-in-left-on-scroll, .slide-in-right-on-scroll, .scale-in-on-scroll, .stagger-item'
    ).forEach(el => observer.observe(el));

    // Add animation classes to sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        if (index > 0) {
            section.classList.add('fade-in-on-scroll');
        }
    });
}

/* ============ SMOOTH SCROLL ============ */
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/* ============ FAQ INTERACTIONS ============ */
function initializeInteractions() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        // Only add event listener if there's no inline onclick handler
        if (!question.hasAttribute('onclick')) {
            question.addEventListener('click', () => {
                // Close other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });

    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.btn-outline');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            addToCart(button);
        });
    });

    // Explore collection button
    const exploreBtn = document.querySelector('.hero-buttons .btn-primary');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            document.querySelector('#shop').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Learn more button
    const learnBtn = document.querySelector('.hero-buttons .btn-secondary');
    if (learnBtn) {
        learnBtn.addEventListener('click', () => {
            document.querySelector('#permit').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Shop now button in promo banner
    const shopNowBtn = document.querySelector('.promo-banner .btn-accent');
    if (shopNowBtn) {
        shopNowBtn.addEventListener('click', () => {
            document.querySelector('#shop').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // View all species button
    const viewAllBtn = document.querySelector('.section-footer .btn-primary');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', () => {
            showNotification('Full species catalog would load here', 'info');
        });
    }

    // Close advertisement buttons
    const closeAdButtons = document.querySelectorAll('.close-ad');
    closeAdButtons.forEach(button => {
        button.addEventListener('click', () => {
            const promoBanner = button.closest('.promo-banner');
            if (promoBanner) {
                promoBanner.classList.add('closed');
                // Remove the element from DOM after animation completes
                setTimeout(() => {
                    promoBanner.remove();
                }, 400);
            }
        });
    });
}

/* ============ ADD TO CART FUNCTIONALITY ============ */
function addToCart(button) {
    const card = button.closest('.tarantula-card');
    const title = card.querySelector('.card-title').textContent;
    const priceText = card.querySelector('.card-price').textContent;
    const price = parseFloat(priceText.replace(/[^\d.]/g, ''));

    // Store in cart
    const cart = JSON.parse(localStorage.getItem('tarantula_cart')) || [];
    cart.push({ name: title, price: price });
    localStorage.setItem('tarantula_cart', JSON.stringify(cart));

    // Update cart count
    updateCartCount();

    // Animate button
    const originalText = button.textContent;
    button.textContent = '✓ Added to Cart';
    button.style.borderColor = '#8b0000';
    button.style.color = '#8b0000';

    setTimeout(() => {
        button.textContent = originalText;
        button.style.borderColor = '';
        button.style.color = '';
    }, 2000);

    showNotification(`${title} added to cart!`, 'success');
}

/* ============ NOTIFICATION SYSTEM ============ */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    let bgColor, textColor;
    if (type === 'success') {
        bgColor = '#8b6f47';
        textColor = '#fff';
    } else if (type === 'error') {
        bgColor = '#8b0000';
        textColor = '#fff';
    } else {
        bgColor = '#8b0000';
        textColor = '#fff';
    }
    
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        padding: 16px 24px;
        background: ${bgColor};
        color: ${textColor};
        border-radius: 8px;
        font-weight: 600;
        z-index: 9998;
        animation: slideInLeft 0.3s ease;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        font-family: 'Montserrat', 'Inter', sans-serif;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutLeft 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/* ============ SCROLL TO TOP ON PAGE LOAD ============ */
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

/* ============ PARALLAX EFFECT ============ */
window.addEventListener('scroll', () => {
    const heroVideo = document.querySelector('.hero-video');
    if (heroVideo) {
        const scrollY = window.scrollY;
        heroVideo.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
});

/* ============ PERFORMANCE OPTIMIZATION ============ */

// Debounce function for scroll events
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Throttle function for frequently called functions
function throttle(func, delay) {
    let lastCall = 0;
    return function (...args) {
        const now = Date.now();
        if (now - lastCall >= delay) {
            lastCall = now;
            func.apply(this, args);
        }
    };
}

/* ============ LAZY LOADING IMAGES ============ */
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeLazyLoading);

/* ============ ACCESSIBILITY IMPROVEMENTS ============ */

// Keyboard navigation for modals and interactive elements
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close search bar if open
        const searchBar = document.querySelector('.search-bar');
        if (searchBar && searchBar.classList.contains('active')) {
            searchBar.classList.remove('active');
        }
        // Close modals
        closeLoginModal();
        closeSignupModal();
        closeCartModal();
        closeSearchModal();
    }
});

// Focus management for better accessibility
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('button, a, input').forEach(el => {
        el.addEventListener('focus', function () {
            this.style.outline = 'none';
            this.style.boxShadow = `0 0 0 3px rgba(139, 0, 0, 0.5)`;
        });

        el.addEventListener('blur', function () {
            this.style.boxShadow = '';
        });
    });
});

/* ============ PAGE VISIBILITY API ============ */
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when tab is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        // Resume animations when tab becomes visible
        document.body.style.animationPlayState = 'running';
    }
});

/* ============ DYNAMIC YEAR IN FOOTER ============ */
function updateFooterYear() {
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = footerYear.innerHTML.replace(/\d{4}/, currentYear);
    }
}

document.addEventListener('DOMContentLoaded', updateFooterYear);

/* ============ CONSOLE WELCOME MESSAGE ============ */
console.log('%c8 Legged Wonders 🕷️', 'font-size: 24px; font-weight: bold; color: #8b0000;');
console.log('%cPremium Tarantula E-Commerce Platform', 'font-size: 14px; color: #8b6f47;');
console.log('%c© 2026 All rights reserved | Ethical Collection | Legally Compliant', 'font-size: 12px; color: #c9b8a8;');
