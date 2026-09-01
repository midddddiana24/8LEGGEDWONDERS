/* ============================================
   ADVANCED PRODUCT GALLERY SYSTEM
   ============================================ */

class ProductGallery {
    constructor() {
        this.products = [];
        this.currentView = 'grid';
        this.currentCarouselIndex = 0;
        this.filteredProducts = [];
        this.currentLightboxProduct = null;
        
        this.initializeProducts();
        this.initializeEventListeners();
        this.displayGallery();
    }

    initializeProducts() {
        this.products = [
            {
                id: 1,
                name: 'Pink Brazilian',
                scientific: 'Acanthoscurria geniculata',
                emoji: '🕷️',
                difficulty: 'intermediate',
                size: 'large',
                price: 89.99,
                temperament: 'defensive',
                origin: 'South America',
                gender: 'female',
                availability: 'in-stock',
                description: 'Beautiful and hardy species, great for experienced keepers',
                images: ['🕷️', '🕷️', '🕷️'],
                rating: 4.5,
                reviews: [
                    { author: 'John D.', rating: 5, text: 'Excellent condition, very responsive!' },
                    { author: 'Sarah M.', rating: 4, text: 'Great communication, fast shipping' }
                ]
            },
            {
                id: 2,
                name: 'Chile Rose Hair',
                scientific: 'Grammostola rosea',
                emoji: '🕷️',
                difficulty: 'beginner',
                size: 'medium',
                price: 49.99,
                temperament: 'docile',
                origin: 'South America',
                gender: 'female',
                availability: 'in-stock',
                description: 'One of the most popular beginner-friendly species',
                images: ['🕷️', '🕷️', '🕷️'],
                rating: 5,
                reviews: [
                    { author: 'Mike T.', rating: 5, text: 'Perfect beginner tarantula!' }
                ]
            },
            {
                id: 3,
                name: 'Singapore Blue',
                scientific: 'Lampropelma violaceopes',
                emoji: '🕷️',
                difficulty: 'advanced',
                size: 'medium',
                price: 129.99,
                temperament: 'aggressive',
                origin: 'Asia',
                gender: 'female',
                availability: 'in-stock',
                description: 'Stunning blue coloration, fast and defensive',
                images: ['🕷️', '🕷️', '🕷️'],
                rating: 4.8,
                reviews: [
                    { author: 'Alex R.', rating: 5, text: 'Incredibly beautiful!' }
                ]
            },
            {
                id: 4,
                name: 'Salmon Pink Birdeater',
                scientific: 'Lasiodora parahybana',
                emoji: '🕷️',
                difficulty: 'intermediate',
                size: 'xlarge',
                price: 99.99,
                temperament: 'defensive',
                origin: 'South America',
                gender: 'female',
                availability: 'in-stock',
                description: 'Largest New World tarantula, impressive size',
                images: ['🕷️', '🕷️', '🕷️'],
                rating: 4.7,
                reviews: []
            },
            {
                id: 5,
                name: 'Red Knee',
                scientific: 'Tliltocatl smithi',
                emoji: '🕷️',
                difficulty: 'beginner',
                size: 'medium',
                price: 59.99,
                temperament: 'docile',
                origin: 'South America',
                gender: 'female',
                availability: 'in-stock',
                description: 'Classic beginner species with iconic red knees',
                images: ['🕷️', '🕷️', '🕷️'],
                rating: 4.9,
                reviews: []
            },
            {
                id: 6,
                name: 'Cobalt Blue',
                scientific: 'Omothymus violipes',
                emoji: '🕷️',
                difficulty: 'advanced',
                size: 'medium',
                price: 149.99,
                temperament: 'aggressive',
                origin: 'Asia',
                gender: 'female',
                availability: 'in-stock',
                description: 'Old World species with stunning coloration',
                images: ['🕷️', '🕷️', '🕷️'],
                rating: 4.6,
                reviews: []
            }
        ];

        // Add more sample products to reach 75
        for (let i = 7; i <= 75; i++) {
            const difficulties = ['beginner', 'intermediate', 'advanced'];
            const sizes = ['small', 'medium', 'large', 'xlarge'];
            const temperaments = ['docile', 'defensive', 'aggressive'];
            const origins = ['South America', 'Africa', 'Asia', 'Australia'];
            const genders = ['female', 'male', 'unsexed'];

            this.products.push({
                id: i,
                name: `Species ${i}`,
                scientific: `Genus species_${i}`,
                emoji: '🕷️',
                difficulty: difficulties[Math.floor(Math.random() * 3)],
                size: sizes[Math.floor(Math.random() * 4)],
                price: Math.floor(Math.random() * 300) + 30,
                temperament: temperaments[Math.floor(Math.random() * 3)],
                origin: origins[Math.floor(Math.random() * 4)],
                gender: genders[Math.floor(Math.random() * 3)],
                availability: Math.random() > 0.8 ? 'pre-order' : 'in-stock',
                description: 'Beautiful tarantula species with unique characteristics',
                images: ['🕷️', '🕷️', '🕷️'],
                rating: Math.floor(Math.random() * 20 + 40) / 10,
                reviews: []
            });
        }

        this.filteredProducts = [...this.products];
    }

    initializeEventListeners() {
        // View toggle
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchView(e.target.closest('.view-btn').dataset.view));
        });

        // Filters
        document.getElementById('gallerySearch')?.addEventListener('input', (e) => this.filterGallery());
        document.getElementById('categoryFilter')?.addEventListener('change', () => this.filterGallery());
        document.getElementById('priceFilter')?.addEventListener('change', () => this.filterGallery());

        // Carousel
        document.getElementById('prevBtn')?.addEventListener('click', () => this.prevCarousel());
        document.getElementById('nextBtn')?.addEventListener('click', () => this.nextCarousel());

        // Lightbox
        document.getElementById('closeLightbox')?.addEventListener('click', () => this.closeLightbox());
        document.getElementById('imagePrev')?.addEventListener('click', () => this.prevImage());
        document.getElementById('imageNext')?.addEventListener('click', () => this.nextImage());

        // Close lightbox on outside click
        document.getElementById('lightboxModal')?.addEventListener('click', (e) => {
            if (e.target.id === 'lightboxModal') {
                this.closeLightbox();
            }
        });
    }

    switchView(view) {
        this.currentView = view;
        
        // Update button states
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');

        // Update gallery display
        document.querySelectorAll('.gallery-view').forEach(v => {
            v.classList.remove('active');
        });

        if (view === 'grid') {
            document.querySelector('.grid-view').classList.add('active');
            this.displayGridView();
        } else if (view === 'list') {
            document.querySelector('.list-view').classList.add('active');
            this.displayListView();
        } else if (view === 'carousel') {
            document.querySelector('.carousel-view').classList.add('active');
            this.displayCarouselView();
        }
    }

    filterGallery() {
        const searchQuery = document.getElementById('gallerySearch')?.value.toLowerCase() || '';
        const difficultyFilter = document.getElementById('categoryFilter')?.value || '';
        const priceFilter = document.getElementById('priceFilter')?.value || '';

        this.filteredProducts = this.products.filter(product => {
            // Search filter
            if (searchQuery && !product.name.toLowerCase().includes(searchQuery) && 
                !product.scientific.toLowerCase().includes(searchQuery)) {
                return false;
            }

            // Difficulty filter
            if (difficultyFilter && product.difficulty !== difficultyFilter) {
                return false;
            }

            // Price filter
            if (priceFilter) {
                const [min, max] = priceFilter.split('-').map(p => p === '' ? Infinity : parseInt(p));
                if (product.price < min || product.price > max) {
                    return false;
                }
            }

            return true;
        });

        this.currentCarouselIndex = 0;
        this.displayGallery();
    }

    displayGallery() {
        if (this.currentView === 'grid') {
            this.displayGridView();
        } else if (this.currentView === 'list') {
            this.displayListView();
        } else if (this.currentView === 'carousel') {
            this.displayCarouselView();
        }
    }

    displayGridView() {
        const grid = document.getElementById('galleryGrid');
        if (!grid) return;

        grid.innerHTML = this.filteredProducts.map(product => `
            <div class="gallery-item" onclick="gallery.openLightbox(${product.id})">
                <div class="gallery-item-image">
                    ${product.emoji}
                    ${product.availability === 'pre-order' ? '<span class="gallery-item-badge">Pre-Order</span>' : ''}
                </div>
                <div class="gallery-item-info">
                    <h3 class="gallery-item-name">${product.name}</h3>
                    <p class="gallery-item-scientific">${product.scientific}</p>
                    <div class="gallery-item-meta">
                        <span class="gallery-item-meta-tag">${product.difficulty}</span>
                        <span class="gallery-item-meta-tag">${product.size}</span>
                    </div>
                    <p class="gallery-item-description">${product.description}</p>
                    <div class="gallery-item-footer">
                        <span class="gallery-item-price">PHP ${product.price}</span>
                        <div class="gallery-item-actions">
                            <button class="gallery-item-action-btn" onclick="event.stopPropagation(); gallery.addToCart(${product.id})">
                                <i class="fas fa-shopping-cart"></i>
                            </button>
                            <button class="gallery-item-action-btn" onclick="event.stopPropagation(); gallery.addToWishlist(${product.id})">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    displayListView() {
        const list = document.getElementById('galleryList');
        if (!list) return;

        list.innerHTML = this.filteredProducts.map(product => `
            <div class="gallery-list-item" onclick="gallery.openLightbox(${product.id})">
                <div class="gallery-list-image">${product.emoji}</div>
                <div class="gallery-list-content">
                    <div class="gallery-list-header">
                        <h3 class="gallery-list-name">${product.name}</h3>
                        <span class="gallery-list-price">PHP ${product.price}</span>
                    </div>
                    <p class="gallery-list-scientific">${product.scientific}</p>
                    <p class="gallery-list-description">${product.description}</p>
                    <div class="gallery-list-specs">
                        <div class="gallery-list-spec">
                            <div class="gallery-list-spec-label">Difficulty</div>
                            <div class="gallery-list-spec-value">${product.difficulty}</div>
                        </div>
                        <div class="gallery-list-spec">
                            <div class="gallery-list-spec-label">Size</div>
                            <div class="gallery-list-spec-value">${product.size}</div>
                        </div>
                        <div class="gallery-list-spec">
                            <div class="gallery-list-spec-label">Origin</div>
                            <div class="gallery-list-spec-value">${product.origin}</div>
                        </div>
                        <div class="gallery-list-spec">
                            <div class="gallery-list-spec-label">Temperament</div>
                            <div class="gallery-list-spec-value">${product.temperament}</div>
                        </div>
                    </div>
                    <div class="gallery-list-actions">
                        <button class="gallery-list-action-btn" onclick="event.stopPropagation(); gallery.openLightbox(${product.id})">
                            <i class="fas fa-eye"></i> View Details
                        </button>
                        <button class="gallery-list-action-btn" onclick="event.stopPropagation(); gallery.addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <button class="gallery-list-action-btn" onclick="event.stopPropagation(); gallery.addToWishlist(${product.id})">
                            <i class="fas fa-heart"></i> Wishlist
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    displayCarouselView() {
        if (this.filteredProducts.length === 0) return;

        const product = this.filteredProducts[this.currentCarouselIndex];
        const slide = document.getElementById('carouselSlide');
        
        if (slide) {
            slide.innerHTML = `
                <div class="carousel-item">
                    <div class="carousel-item-image">${product.emoji}</div>
                    <h3 class="carousel-item-name">${product.name}</h3>
                    <p class="carousel-item-scientific">${product.scientific}</p>
                    <p class="carousel-item-description">${product.description}</p>
                    <div class="carousel-item-meta">
                        <div class="carousel-item-meta-item">
                            <div class="carousel-item-meta-label">Difficulty</div>
                            <div class="carousel-item-meta-value">${product.difficulty}</div>
                        </div>
                        <div class="carousel-item-meta-item">
                            <div class="carousel-item-meta-label">Size</div>
                            <div class="carousel-item-meta-value">${product.size}</div>
                        </div>
                        <div class="carousel-item-meta-item">
                            <div class="carousel-item-meta-label">Origin</div>
                            <div class="carousel-item-meta-value">${product.origin}</div>
                        </div>
                        <div class="carousel-item-meta-item">
                            <div class="carousel-item-meta-label">Temperament</div>
                            <div class="carousel-item-meta-value">${product.temperament}</div>
                        </div>
                    </div>
                    <div class="carousel-item-price">PHP ${product.price}</div>
                </div>
            `;
        }

        // Update indicators
        const indicators = document.getElementById('indicators');
        if (indicators) {
            indicators.innerHTML = this.filteredProducts.map((_, i) => `
                <div class="carousel-indicator ${i === this.currentCarouselIndex ? 'active' : ''}" 
                     onclick="gallery.goToCarouselSlide(${i})"></div>
            `).join('');
        }
    }

    prevCarousel() {
        this.currentCarouselIndex = (this.currentCarouselIndex - 1 + this.filteredProducts.length) % this.filteredProducts.length;
        this.displayCarouselView();
    }

    nextCarousel() {
        this.currentCarouselIndex = (this.currentCarouselIndex + 1) % this.filteredProducts.length;
        this.displayCarouselView();
    }

    goToCarouselSlide(index) {
        this.currentCarouselIndex = index;
        this.displayCarouselView();
    }

    openLightbox(productId) {
        this.currentLightboxProduct = this.products.find(p => p.id === productId);
        if (!this.currentLightboxProduct) return;

        const modal = document.getElementById('lightboxModal');
        if (modal) {
            modal.classList.add('active');
            this.updateLightboxContent();
        }
    }

    closeLightbox() {
        const modal = document.getElementById('lightboxModal');
        if (modal) {
            modal.classList.remove('active');
        }
    }

    updateLightboxContent() {
        const p = this.currentLightboxProduct;

        document.getElementById('lightboxName').textContent = p.name;
        document.getElementById('lightboxScientific').textContent = p.scientific;
        document.getElementById('lightboxPrice').textContent = `PHP ${p.price}`;
        document.getElementById('lightboxAvailability').textContent = p.availability === 'in-stock' ? 'In Stock' : 'Pre-Order';
        document.getElementById('lightboxDifficulty').textContent = p.difficulty;
        document.getElementById('lightboxSize').textContent = p.size;
        document.getElementById('lightboxOrigin').textContent = p.origin;
        document.getElementById('lightboxTemperament').textContent = p.temperament;
        document.getElementById('lightboxDescription').textContent = p.description;
        document.getElementById('reviewCount').textContent = p.reviews.length;
        document.getElementById('lightboxImage').src = '';

        // Display thumbnails
        const thumbnails = document.getElementById('thumbnails');
        if (thumbnails) {
            thumbnails.innerHTML = p.images.map((img, i) => `
                <div class="thumbnail ${i === 0 ? 'active' : ''}" onclick="gallery.selectImage(${i})">
                    ${p.emoji}
                </div>
            `).join('');
        }

        // Display reviews
        const reviewsList = document.getElementById('reviewsList');
        if (reviewsList) {
            reviewsList.innerHTML = p.reviews.map(review => `
                <div class="review-item">
                    <div class="review-author">${review.author}</div>
                    <div class="review-rating">${'⭐'.repeat(review.rating)}</div>
                    <div class="review-text">${review.text}</div>
                </div>
            `).join('');
        }

        // Update action buttons
        document.getElementById('addToCartBtn')?.addEventListener('click', () => {
            this.addToCart(p.id);
            this.showNotification(`${p.name} added to cart!`);
        });

        document.getElementById('addToWishlistBtn')?.addEventListener('click', () => {
            this.addToWishlist(p.id);
            this.showNotification(`${p.name} added to wishlist!`);
        });
    }

    selectImage(index) {
        document.querySelectorAll('.thumbnail').forEach((t, i) => {
            t.classList.toggle('active', i === index);
        });
    }

    prevImage() {
        const current = Array.from(document.querySelectorAll('.thumbnail')).findIndex(t => t.classList.contains('active'));
        const prev = (current - 1 + this.currentLightboxProduct.images.length) % this.currentLightboxProduct.images.length;
        this.selectImage(prev);
    }

    nextImage() {
        const current = Array.from(document.querySelectorAll('.thumbnail')).findIndex(t => t.classList.contains('active'));
        const next = (current + 1) % this.currentLightboxProduct.images.length;
        this.selectImage(next);
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            let cart = JSON.parse(localStorage.getItem('tarantula_cart')) || [];
            cart.push(product);
            localStorage.setItem('tarantula_cart', JSON.stringify(cart));
            this.updateCartCount();
        }
    }

    addToWishlist(productId) {
        const product = this.products.find(p => p.id === productId);
        if (product) {
            let wishlist = JSON.parse(localStorage.getItem('tarantula_wishlist')) || [];
            if (!wishlist.find(p => p.id === productId)) {
                wishlist.push(product);
                localStorage.setItem('tarantula_wishlist', JSON.stringify(wishlist));
            }
        }
    }

    updateCartCount() {
        const cart = JSON.parse(localStorage.getItem('tarantula_cart')) || [];
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            cartCount.textContent = cart.length;
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0, 212, 255, 0.9);
            color: #0a0a0a;
            padding: 15px 25px;
            border-radius: 8px;
            z-index: 10000;
            font-weight: 600;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Initialize gallery when DOM is ready
let gallery;
document.addEventListener('DOMContentLoaded', () => {
    gallery = new ProductGallery();
});
