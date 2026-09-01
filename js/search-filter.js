/* ============================================
   ADVANCED SEARCH & FILTER SYSTEM
   ============================================ */

class AdvancedSearchFilter {
    constructor() {
        this.allProducts = [];
        this.filteredProducts = [];
        this.currentPage = 1;
        this.productsPerPage = 12;
        this.activeFilters = {};
        this.searchQuery = '';
        
        // Sample product database
        this.initializeProducts();
        this.initializeEventListeners();
    }

    initializeProducts() {
        this.allProducts = [
            {
                id: 1,
                name: 'Pink Brazilian',
                scientific: 'Acanthoscurria geniculata',
                image: 'assets/images/pinkbrazilian.jpg',
                emoji: '🕷️',
                difficulty: 'intermediate',
                size: 'large',
                price: 89.99,
                temperament: 'defensive',
                origin: 'south-america',
                gender: 'female',
                availability: 'in-stock',
                special: 'web-spinner',
                description: 'Beautiful and hardy, great for experienced keepers'
            },
            {
                id: 2,
                name: 'Chile Rose Hair',
                scientific: 'Grammostola rosea',
                image: 'assets/images/chilieanrose.webp',
                emoji: '🕷️',
                difficulty: 'beginner',
                size: 'medium',
                price: 49.99,
                temperament: 'docile',
                origin: 'south-america',
                gender: 'female',
                availability: 'in-stock',
                special: 'burrower',
                description: 'One of the most popular beginner-friendly species'
            },
            {
                id: 3,
                name: 'Singapore Blue',
                scientific: 'Lampropelma violaceopes',
                image: 'assets/images/Singapore_blue.jpg',
                emoji: '🕷️',
                difficulty: 'advanced',
                size: 'medium',
                price: 129.99,
                temperament: 'aggressive',
                origin: 'asia',
                gender: 'female',
                availability: 'in-stock',
                special: 'color-changing',
                description: 'Stunning blue coloration, fast and defensive'
            },
            {
                id: 4,
                name: 'Salmon Pink Birdeater',
                scientific: 'Lasiodora parahybana',
                image: 'assets/images/salmonpink.webp',
                emoji: '🕷️',
                difficulty: 'intermediate',
                size: 'xlarge',
                price: 99.99,
                temperament: 'defensive',
                origin: 'south-america',
                gender: 'female',
                availability: 'in-stock',
                special: 'burrower',
                description: 'Largest New World tarantula, impressive size'
            },
            {
                id: 5,
                name: 'Red Knee',
                scientific: 'Tliltocatl smithi',
                image: 'assets/images/mexicanredknee.jpg',
                emoji: '🕷️',
                difficulty: 'beginner',
                size: 'medium',
                price: 59.99,
                temperament: 'docile',
                origin: 'south-america',
                gender: 'female',
                availability: 'in-stock',
                special: 'burrower',
                description: 'Classic beginner species with iconic red knees'
            },
            {
                id: 6,
                name: 'Cobalt Blue',
                scientific: 'Omothymus violipes',
                image: 'assets/images/cobaltblue.webp',
                emoji: '🕷️',
                difficulty: 'advanced',
                size: 'medium',
                price: 149.99,
                temperament: 'aggressive',
                origin: 'asia',
                gender: 'female',
                availability: 'in-stock',
                special: 'web-spinner',
                description: 'Old World species with stunning coloration'
            },
            {
                id: 7,
                name: 'Gooty Sapphire Ornamental',
                scientific: 'Poecilotheria metallica',
                image: 'assets/images/gootysapphire.jpeg',
                emoji: '🕷️',
                difficulty: 'advanced',
                size: 'medium',
                price: 199.99,
                temperament: 'aggressive',
                origin: 'asia',
                gender: 'female',
                availability: 'pre-order',
                special: 'color-changing',
                description: 'Rare and highly sought after for brilliant colors'
            },
            {
                id: 8,
                name: 'Mexican Red Leg',
                scientific: 'Brachypelma smithi',
                image: 'assets/images/redknee.webp',
                emoji: '🕷️',
                difficulty: 'beginner',
                size: 'medium',
                price: 69.99,
                temperament: 'docile',
                origin: 'south-america',
                gender: 'female',
                availability: 'in-stock',
                special: 'burrower',
                description: 'Popular beginner species with docile temperament'
            },
            {
                id: 9,
                name: 'P. striata',
                scientific: 'Poecilotheria striata',
                image: 'assets/images/pstriata.webp',
                emoji: '🕷️',
                difficulty: 'advanced',
                size: 'large',
                price: 129.99,
                temperament: 'aggressive',
                origin: 'asia',
                gender: 'male',
                availability: 'in-stock',
                special: 'arboreal',
                description: 'Beautiful arboreal species, requires experience'
            },
            {
                id: 10,
                name: 'Skeleton Tarantula',
                scientific: 'Ephebopus murinus',
                image: 'assets/images/skeleton.webp',
                emoji: '🕷️',
                difficulty: 'advanced',
                size: 'large',
                price: 139.99,
                temperament: 'defensive',
                origin: 'south-america',
                gender: 'female',
                availability: 'in-stock',
                special: 'burrower',
                description: 'Hardy and impressive, needs secure enclosure'
            },
            {
                id: 11,
                name: 'Singapore Blue Sling',
                scientific: 'Lampropelma violaceopes',
                image: 'assets/images/singaporebluesling.jpg',
                emoji: '🕷️',
                difficulty: 'intermediate',
                size: 'small',
                price: 34.99,
                temperament: 'aggressive',
                origin: 'asia',
                gender: 'unsexed',
                availability: 'in-stock',
                special: 'color-changing',
                description: 'Juvenile blue beauties with bright colors'
            },
            {
                id: 12,
                name: 'Balck Widow',
                scientific: 'Latrodectus mactans',
                image: 'assets/images/skeleton.webp',
                emoji: '🕷️',
                difficulty: 'advanced',
                size: 'small',
                price: 44.99,
                temperament: 'docile',
                origin: 'africa',
                gender: 'female',
                availability: 'in-stock',
                special: 'web-spinner',
                description: 'Iconic species, requires careful handling'
            }
        ];

        // Add more real tarantula species
        const realSpecies = [
            {
                id: 13,
                name: 'OBT (Orange Baboon)',
                scientific: 'Pterinochilus murinus',
                image: 'assets/images/obt.jpg',
                emoji: '🕷️',
                difficulty: 'advanced',
                size: 'medium',
                price: 74.99,
                temperament: 'aggressive',
                origin: 'africa',
                gender: 'female',
                availability: 'in-stock',
                special: 'burrower',
                category: 'tarantula',
                legspan: '5.5 inches',
                lifespan: '12 years',
                description: 'Highly aggressive species, beautiful orange coloration'
            },
            {
                id: 14,
                name: 'Arizona Blonde',
                scientific: 'Aphonopelma chalcodes',
                image: 'assets/images/arizona.webp',
                emoji: '🕷️',
                difficulty: 'beginner',
                size: 'medium',
                price: 54.99,
                temperament: 'docile',
                origin: 'south-america',
                gender: 'female',
                availability: 'in-stock',
                special: 'burrower',
                category: 'tarantula',
                legspan: '5 inches',
                lifespan: '12 years',
                description: 'Perfect beginner species, calm and hardy'
            },
            {
                id: 15,
                name: 'Venezuelan Suntiger',
                scientific: 'Psalmopoeus irminia',
                image: 'assets/images/venezuelansuntiger.jpg',
                emoji: '🕷️',
                difficulty: 'intermediate',
                size: 'small',
                price: 64.99,
                temperament: 'defensive',
                origin: 'south-america',
                gender: 'unsexed',
                availability: 'in-stock',
                special: 'arboreal',
                category: 'tarantula',
                legspan: '3.5 inches',
                lifespan: '6 years',
                description: 'Beautiful striped pattern, arboreal beauty'
            },
            {
                id: 16,
                name: 'Brazilian Whiteknee',
                scientific: 'Acanthoscurria geniculata',
                image: 'assets/images/brazilianwhiteknee.jpg',
                emoji: '🕷️',
                difficulty: 'intermediate',
                size: 'large',
                price: 84.99,
                temperament: 'defensive',
                origin: 'south-america',
                gender: 'female',
                availability: 'in-stock',
                special: 'web-spinner',
                category: 'tarantula',
                legspan: '6 inches',
                lifespan: '15 years',
                description: 'Impressive size and striking appearance'
            },
            {
                id: 17,
                name: 'Emeriss Green',
                scientific: 'Poecilotheria vittata',
                image: 'assets/images/gootysapphire.jpeg',
                emoji: '🕷️',
                difficulty: 'advanced',
                size: 'large',
                price: 149.99,
                temperament: 'aggressive',
                origin: 'asia',
                gender: 'female',
                availability: 'pre-order',
                special: 'color-changing',
                category: 'tarantula',
                legspan: '6.5 inches',
                lifespan: '12 years',
                description: 'Stunning green metallic beauty, rare species'
            },
            {
                id: 18,
                name: 'Greenbottle Blue',
                scientific: 'Chromatopelma cyaneopubescens',
                image: 'assets/images/Singapore_blue.jpg',
                emoji: '🕷️',
                difficulty: 'intermediate',
                size: 'medium',
                price: 94.99,
                temperament: 'defensive',
                origin: 'asia',
                gender: 'female',
                availability: 'in-stock',
                special: 'arboreal',
                category: 'tarantula',
                legspan: '5.5 inches',
                lifespan: '12 years',
                description: 'Beautiful metallic blue, semi-arboreal'
            },
            {
                id: 19,
                name: 'Tangerine Leopard',
                scientific: 'Gnathosmug onyx',
                emoji: '🕷️',
                difficulty: 'beginner',
                size: 'small',
                price: 39.99,
                temperament: 'docile',
                origin: 'south-america',
                gender: 'unsexed',
                availability: 'in-stock',
                special: 'burrower',
                category: 'tarantula',
                legspan: '3 inches',
                lifespan: '7 years',
                description: 'Beginner-friendly sling with unique pattern'
            },
            {
                id: 20,
                name: 'Mombasa Golden',
                scientific: 'Trachypus sp.',
                emoji: '🕷️',
                difficulty: 'advanced',
                size: 'large',
                price: 159.99,
                temperament: 'aggressive',
                origin: 'africa',
                gender: 'female',
                availability: 'in-stock',
                special: 'burrower',
                category: 'tarantula',
                legspan: '6 inches',
                lifespan: '14 years',
                description: 'Rare African species with golden coloration'
            }
        ];

        // Add accessories/supplies
        const accessories = [
            {
                id: 100,
                name: 'Enclosure Kit - Small',
                scientific: 'Acrylic Housing',
                emoji: '📦',
                difficulty: 'beginner',
                size: 'N/A',
                price: 24.99,
                temperament: 'N/A',
                origin: 'USA',
                gender: 'N/A',
                availability: 'in-stock',
                special: 'housing',
                category: 'accessories',
                description: 'Complete small enclosure kit for baby tarantulas'
            },
            {
                id: 101,
                name: 'Enclosure Kit - Medium',
                scientific: 'Glass Housing',
                emoji: '📦',
                difficulty: 'beginner',
                size: 'N/A',
                price: 39.99,
                temperament: 'N/A',
                origin: 'USA',
                gender: 'N/A',
                availability: 'in-stock',
                special: 'housing',
                category: 'accessories',
                description: 'Medium enclosure with ventilation and hide'
            },
            {
                id: 102,
                name: 'Coco Fiber Substrate',
                scientific: 'Natural Bedding',
                emoji: '🌱',
                difficulty: 'beginner',
                size: 'N/A',
                price: 12.99,
                temperament: 'N/A',
                origin: 'USA',
                gender: 'N/A',
                availability: 'in-stock',
                special: 'substrate',
                category: 'accessories',
                description: '5 liter bag of premium coco fiber substrate'
            },
            {
                id: 103,
                name: 'Humidity Gauge Digital',
                scientific: 'Hygrometer',
                emoji: '💧',
                difficulty: 'beginner',
                size: 'N/A',
                price: 14.99,
                temperament: 'N/A',
                origin: 'USA',
                gender: 'N/A',
                availability: 'in-stock',
                special: 'equipment',
                category: 'accessories',
                description: 'Digital humidity and temperature gauge'
            },
            {
                id: 104,
                name: 'Thermometer Strip',
                scientific: 'Temperature Control',
                emoji: '🌡️',
                difficulty: 'beginner',
                size: 'N/A',
                price: 9.99,
                temperament: 'N/A',
                origin: 'USA',
                gender: 'N/A',
                availability: 'in-stock',
                special: 'equipment',
                category: 'accessories',
                description: 'Self-adhesive thermometer strips'
            },
            {
                id: 105,
                name: 'Hide/Burrow - Cork Bark',
                scientific: 'Natural Decoration',
                emoji: '🪵',
                difficulty: 'beginner',
                size: 'N/A',
                price: 8.99,
                temperament: 'N/A',
                origin: 'USA',
                gender: 'N/A',
                availability: 'in-stock',
                special: 'decoration',
                category: 'accessories',
                description: 'Natural cork bark hide for burrowing species'
            },
            {
                id: 106,
                name: 'Cricket Starter Colony',
                scientific: 'Live Food',
                emoji: '🦗',
                difficulty: 'beginner',
                size: 'N/A',
                price: 16.99,
                temperament: 'N/A',
                origin: 'USA',
                gender: 'N/A',
                availability: 'in-stock',
                special: 'food',
                category: 'accessories',
                description: '100 mixed-size live crickets for feeding'
            },
            {
                id: 107,
                name: 'Dubia Roach Colony',
                scientific: 'Live Food',
                emoji: '🪳',
                difficulty: 'beginner',
                size: 'N/A',
                price: 19.99,
                temperament: 'N/A',
                origin: 'USA',
                gender: 'N/A',
                availability: 'in-stock',
                special: 'food',
                category: 'accessories',
                description: '50 Dubia roaches starter culture'
            },
            {
                id: 108,
                name: 'Care Guide Bundle',
                scientific: 'Educational',
                emoji: '📚',
                difficulty: 'beginner',
                size: 'N/A',
                price: 29.99,
                temperament: 'N/A',
                origin: 'USA',
                gender: 'N/A',
                availability: 'in-stock',
                special: 'guide',
                category: 'accessories',
                description: 'Complete care guide bundle for all species'
            },
            {
                id: 109,
                name: 'Feeding Tweezers Pack',
                scientific: 'Tools',
                emoji: '🔧',
                difficulty: 'beginner',
                size: 'N/A',
                price: 6.99,
                temperament: 'N/A',
                origin: 'USA',
                gender: 'N/A',
                availability: 'in-stock',
                special: 'tools',
                category: 'accessories',
                description: 'Set of 3 feeding tweezers for safe feeding'
            }
        ];

        // Combine all products
        this.allProducts = [...this.allProducts, ...realSpecies, ...accessories];

        this.filteredProducts = [...this.allProducts];
    }

    initializeEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('searchInput');
        const clearSearch = document.getElementById('clearSearch');
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.handleSearch(e));
            searchInput.addEventListener('focus', () => this.showSearchSuggestions());
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.search-input-wrapper') && 
                    !e.target.closest('.search-suggestions')) {
                    document.getElementById('searchSuggestions').innerHTML = '';
                }
            });
        }

        if (clearSearch) {
            clearSearch.addEventListener('click', () => this.clearSearch());
        }

        // Filter toggle
        const filterToggle = document.getElementById('filterToggle');
        if (filterToggle) {
            filterToggle.addEventListener('click', () => this.toggleFilterSidebar());
        }

        // Close filters on mobile
        const closeFilters = document.getElementById('closeFilters');
        if (closeFilters) {
            closeFilters.addEventListener('click', () => this.toggleFilterSidebar());
        }

        // Filter checkboxes
        const filterCheckboxes = document.querySelectorAll('[data-filter-type]');
        filterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => this.updateActiveFilters());
        });

        // Price range slider
        const priceRange = document.getElementById('priceRange');
        if (priceRange) {
            priceRange.addEventListener('input', (e) => {
                document.getElementById('maxPriceDisplay').textContent = e.target.value;
            });
        }

        // Sort
        const sortBy = document.getElementById('sortBy');
        if (sortBy) {
            sortBy.addEventListener('change', (e) => this.sortProducts(e.target.value));
        }

        // Reset filters
        const resetFilters = document.getElementById('resetFilters');
        if (resetFilters) {
            resetFilters.addEventListener('click', () => this.resetAllFilters());
        }

        // Apply filters
        const applyFilters = document.getElementById('applyFilters');
        if (applyFilters) {
            applyFilters.addEventListener('click', () => this.applyFilters());
        }

        // Load more
        const loadMore = document.getElementById('loadMore');
        if (loadMore) {
            loadMore.addEventListener('click', () => this.loadMoreProducts());
        }

        // Load initial products
        this.displayProducts();
    }

    handleSearch(e) {
        this.searchQuery = e.target.value.toLowerCase().trim();
        const clearBtn = document.getElementById('clearSearch');
        
        if (this.searchQuery) {
            clearBtn.style.display = 'block';
        } else {
            clearBtn.style.display = 'none';
        }

        this.filterAndDisplay();
    }

    clearSearch() {
        document.getElementById('searchInput').value = '';
        document.getElementById('searchInput').focus();
        document.getElementById('clearSearch').style.display = 'none';
        this.searchQuery = '';
        this.filterAndDisplay();
    }

    showSearchSuggestions() {
        if (!this.searchQuery) {
            const suggestions = this.allProducts.slice(0, 6);
            this.displaySuggestions(suggestions);
        }
    }

    displaySuggestions(suggestions) {
        const suggestionsContainer = document.getElementById('searchSuggestions');
        if (!suggestionsContainer) return;

        suggestionsContainer.innerHTML = suggestions.map(product => `
            <div class="suggestion-item" onclick="searchFilter.selectSuggestion('${product.name}')">
                <span class="suggestion-species">${product.name}</span>
                <span class="suggestion-scientific">${product.scientific}</span>
            </div>
        `).join('');
    }

    selectSuggestion(name) {
        document.getElementById('searchInput').value = name;
        this.searchQuery = name.toLowerCase();
        document.getElementById('searchSuggestions').innerHTML = '';
        document.getElementById('clearSearch').style.display = 'block';
        this.filterAndDisplay();
    }

    updateActiveFilters() {
        const filters = {};
        const checkboxes = document.querySelectorAll('[data-filter-type]:checked');
        
        checkboxes.forEach(checkbox => {
            const type = checkbox.dataset.filterType;
            const value = checkbox.value;
            
            if (!filters[type]) {
                filters[type] = [];
            }
            filters[type].push(value);
        });

        this.activeFilters = filters;
        
        // Update filter count
        const filterCount = document.getElementById('filterCount');
        if (filterCount) {
            const totalFilters = Object.values(filters).reduce((sum, arr) => sum + arr.length, 0);
            filterCount.textContent = totalFilters;
        }
    }

    applyFilters() {
        this.filterAndDisplay();
        this.toggleFilterSidebar();
        this.displayActiveFilterTags();
    }

    filterAndDisplay() {
        this.filteredProducts = this.allProducts.filter(product => {
            // Search filter
            if (this.searchQuery) {
                const matchesSearch = 
                    product.name.toLowerCase().includes(this.searchQuery) ||
                    product.scientific.toLowerCase().includes(this.searchQuery);
                if (!matchesSearch) return false;
            }

            // Difficulty filter
            if (this.activeFilters.difficulty && this.activeFilters.difficulty.length > 0) {
                if (!this.activeFilters.difficulty.includes(product.difficulty)) return false;
            }

            // Size filter
            if (this.activeFilters.size && this.activeFilters.size.length > 0) {
                if (!this.activeFilters.size.includes(product.size)) return false;
            }

            // Temperament filter
            if (this.activeFilters.temperament && this.activeFilters.temperament.length > 0) {
                if (!this.activeFilters.temperament.includes(product.temperament)) return false;
            }

            // Origin filter
            if (this.activeFilters.origin && this.activeFilters.origin.length > 0) {
                if (!this.activeFilters.origin.includes(product.origin)) return false;
            }

            // Gender filter
            if (this.activeFilters.gender && this.activeFilters.gender.length > 0) {
                if (!this.activeFilters.gender.includes(product.gender)) return false;
            }

            // Availability filter
            if (this.activeFilters.availability && this.activeFilters.availability.length > 0) {
                if (!this.activeFilters.availability.includes(product.availability)) return false;
            }

            // Special features filter
            if (this.activeFilters.special && this.activeFilters.special.length > 0) {
                if (!this.activeFilters.special.includes(product.special)) return false;
            }

            // Price filter
            const maxPrice = parseInt(document.getElementById('maxPrice')?.value) || 500;
            if (product.price > maxPrice) return false;

            return true;
        });

        this.currentPage = 1;
        this.displayProducts();
    }

    displayProducts() {
        const grid = document.getElementById('productsGrid');
        const noResults = document.getElementById('noResults');
        const resultsCount = document.getElementById('resultCount');

        if (!grid) return;

        if (this.filteredProducts.length === 0) {
            grid.style.display = 'none';
            noResults.style.display = 'block';
            resultsCount.textContent = '0';
            return;
        }

        grid.style.display = 'grid';
        noResults.style.display = 'none';

        const start = 0;
        const end = Math.min(this.currentPage * this.productsPerPage, this.filteredProducts.length);
        const productsToDisplay = this.filteredProducts.slice(start, end);

        grid.innerHTML = productsToDisplay.map(product => `
            <div class="product-card" onclick="searchFilter.viewProduct(${product.id})">
                <div class="product-image">${product.emoji}</div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-scientific">${product.scientific}</p>
                    <div class="product-meta">
                        <span class="product-meta-item">
                            <i class="fas fa-ruler"></i>
                            ${product.size.charAt(0).toUpperCase() + product.size.slice(1)}
                        </span>
                        <span class="product-meta-item">
                            <i class="fas fa-graduation-cap"></i>
                            ${product.difficulty.charAt(0).toUpperCase() + product.difficulty.slice(1)}
                        </span>
                    </div>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">PHP ${product.price}</span>
                        <div class="product-actions">
                            <button class="product-action-btn" title="Add to Wishlist" onclick="event.stopPropagation(); searchFilter.addToWishlist(${product.id})">
                                <i class="fas fa-heart"></i>
                            </button>
                            <button class="product-action-btn" title="Add to Cart" onclick="event.stopPropagation(); searchFilter.addToCart(${product.id})">
                                <i class="fas fa-shopping-cart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        resultsCount.textContent = this.filteredProducts.length;
        this.updateLoadMoreButton();
    }

    displayActiveFilterTags() {
        const tagsContainer = document.getElementById('activeFilters');
        if (!tagsContainer) return;

        let tags = '';
        for (const [type, values] of Object.entries(this.activeFilters)) {
            values.forEach(value => {
                const displayValue = value.charAt(0).toUpperCase() + value.slice(1).replace('-', ' ');
                tags += `
                    <div class="filter-tag">
                        ${displayValue}
                        <button onclick="searchFilter.removeFilter('${type}', '${value}')">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `;
            });
        }
        tagsContainer.innerHTML = tags;
    }

    removeFilter(type, value) {
        const checkbox = document.querySelector(`input[value="${value}"][data-filter-type="${type}"]`);
        if (checkbox) {
            checkbox.checked = false;
            this.updateActiveFilters();
            this.filterAndDisplay();
            this.displayActiveFilterTags();
        }
    }

    sortProducts(sortType) {
        switch(sortType) {
            case 'price-low':
                this.filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                this.filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'newest':
                this.filteredProducts.sort((a, b) => b.id - a.id);
                break;
            case 'popular':
                this.filteredProducts.sort(() => Math.random() - 0.5);
                break;
            case 'featured':
            default:
                this.filteredProducts.sort((a, b) => a.id - b.id);
        }
        this.currentPage = 1;
        this.displayProducts();
    }

    toggleFilterSidebar() {
        const sidebar = document.getElementById('filterSidebar');
        if (sidebar) {
            sidebar.classList.toggle('active');
        }
    }

    resetAllFilters() {
        document.querySelectorAll('[data-filter-type]').forEach(checkbox => {
            checkbox.checked = false;
        });
        document.getElementById('searchInput').value = '';
        document.getElementById('maxPrice').value = '';
        this.activeFilters = {};
        this.searchQuery = '';
        document.getElementById('filterCount').textContent = '0';
        document.getElementById('clearSearch').style.display = 'none';
        this.filterAndDisplay();
        this.displayActiveFilterTags();
    }

    loadMoreProducts() {
        this.currentPage++;
        const grid = document.getElementById('productsGrid');
        const start = (this.currentPage - 1) * this.productsPerPage;
        const end = Math.min(this.currentPage * this.productsPerPage, this.filteredProducts.length);
        const newProducts = this.filteredProducts.slice(start, end);

        const newHTML = newProducts.map(product => `
            <div class="product-card" onclick="searchFilter.viewProduct(${product.id})">
                <div class="product-image">${product.emoji}</div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-scientific">${product.scientific}</p>
                    <div class="product-meta">
                        <span class="product-meta-item">
                            <i class="fas fa-ruler"></i>
                            ${product.size.charAt(0).toUpperCase() + product.size.slice(1)}
                        </span>
                        <span class="product-meta-item">
                            <i class="fas fa-graduation-cap"></i>
                            ${product.difficulty.charAt(0).toUpperCase() + product.difficulty.slice(1)}
                        </span>
                    </div>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">PHP ${product.price}</span>
                        <div class="product-actions">
                            <button class="product-action-btn" title="Add to Wishlist" onclick="event.stopPropagation(); searchFilter.addToWishlist(${product.id})">
                                <i class="fas fa-heart"></i>
                            </button>
                            <button class="product-action-btn" title="Add to Cart" onclick="event.stopPropagation(); searchFilter.addToCart(${product.id})">
                                <i class="fas fa-shopping-cart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        grid.innerHTML += newHTML;
        this.updateLoadMoreButton();
    }

    updateLoadMoreButton() {
        const loadMore = document.getElementById('loadMore');
        if (loadMore) {
            const totalShowing = this.currentPage * this.productsPerPage;
            if (totalShowing >= this.filteredProducts.length) {
                loadMore.style.display = 'none';
            } else {
                loadMore.style.display = 'block';
            }
        }
    }

    viewProduct(productId) {
        const product = this.allProducts.find(p => p.id === productId);
        if (product) {
            alert(`Viewing: ${product.name}\n\nScientific: ${product.scientific}\nPrice: PHP ${product.price}\n\n(Detailed product page coming soon!)`);
        }
    }

    addToCart(productId) {
        const product = this.allProducts.find(p => p.id === productId);
        if (product) {
            let cart = JSON.parse(localStorage.getItem('tarantula_cart')) || [];
            cart.push(product);
            localStorage.setItem('tarantula_cart', JSON.stringify(cart));
            this.showNotification(`${product.name} added to cart!`);
        }
    }

    addToWishlist(productId) {
        const product = this.allProducts.find(p => p.id === productId);
        if (product) {
            let wishlist = JSON.parse(localStorage.getItem('tarantula_wishlist')) || [];
            if (!wishlist.find(p => p.id === productId)) {
                wishlist.push(product);
                localStorage.setItem('tarantula_wishlist', JSON.stringify(wishlist));
                this.showNotification(`${product.name} added to wishlist!`);
            } else {
                this.showNotification(`${product.name} is already in your wishlist`);
            }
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

// Initialize the search and filter system when DOM is ready
let searchFilter;
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('searchInput')) {
        searchFilter = new AdvancedSearchFilter();
    }
});
