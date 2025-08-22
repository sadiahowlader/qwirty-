// Main JavaScript for Qwirty E-commerce Site

// Product data
const products = [
    {
        id: 1,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=1"
    },
    {
        id: 2,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=2"
    },
    {
        id: 3,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=3"
    },
    {
        id: 4,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=4"
    },
    {
        id: 5,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=5"
    },
    {
        id: 6,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=6"
    },
    {
        id: 7,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=7"
    },
    {
        id: 8,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=8"
    },
    {
        id: 9,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=9"
    },
    {
        id: 10,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=10"
    },
    {
        id: 11,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=11"
    },
    {
        id: 12,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=12"
    },
    {
        id: 13,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=13"
    },
    {
        id: 14,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=14"
    },
    {
        id: 15,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=15"
    },
    {
        id: 16,
        name: "Product Name",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, corporis laboriosam nihil tempore esse, veniam sit vitae beatae natus debitis quae cumque sequi. Architecto dolore laudantium ad provident assumenda quae!",
        price: 27.99,
        image: "https://picsum.photos/250/300?random=16"
    }
];

// Shopping cart functionality
let cart = [];

// DOM elements
const productsGrid = document.querySelector('.products-grid');
const searchInput = document.querySelector('.search-bar input');
const searchButton = document.querySelector('.search-bar button');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    showLoadingSkeletons();
    
    // Simulate loading delay for better UX demonstration
    setTimeout(() => {
        renderProducts(products);
        initializeAnimations();
    }, 1500);
    
    setupEventListeners();
});

// Initialize animations and interactive features
function initializeAnimations() {
    // Add stagger animation to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 80);
    });
    
    // Add scroll-triggered animations
    setupScrollAnimations();
}

// Show loading skeletons
function showLoadingSkeletons() {
    const skeletonHTML = Array(16).fill().map(() => `
        <div class="product-skeleton">
            <div class="skeleton-image"></div>
            <div class="skeleton-content">
                <div class="skeleton-title"></div>
                <div class="skeleton-description"></div>
                <div class="skeleton-footer">
                    <div class="skeleton-price"></div>
                    <div class="skeleton-button"></div>
                </div>
            </div>
        </div>
    `).join('');
    
    productsGrid.innerHTML = skeletonHTML;
}

// Render products to the grid
function renderProducts(productList) {
    const productHTML = productList.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-content">
                <h2 class="product-title">Product Name</h2>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">
                        <span class="product-price-label">Price:</span>
                        <strong>$${product.price.toFixed(2)}</strong>
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <span class="material-icons">add_shopping_cart</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    productsGrid.innerHTML = productHTML;
    
    // Add fade-in animation
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            
            requestAnimationFrame(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        }, index * 100);
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        updateCartDisplay();
        showAddToCartFeedback(productId);
    }
}

// Update cart display (you can enhance this)
function updateCartDisplay() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    console.log(`Cart updated: ${cartCount} items`);
    // You could add a cart counter badge here
}

// Show feedback when item is added to cart
function showAddToCartFeedback(productId) {
    const productCard = document.querySelector(`[data-product-id="${productId}"]`);
    const button = productCard.querySelector('.add-to-cart-btn');
    
    const originalHTML = button.innerHTML;
    button.innerHTML = '<span class="material-icons">check</span>';
    button.style.background = '#28a745';
    
    setTimeout(() => {
        button.innerHTML = originalHTML;
        button.style.background = '';
    }, 1000);
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Add easter eggs and enhanced interactions
    addEasterEggs();
    
    // Mobile menu toggle (if you want to add mobile menu later)
    // const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    // if (mobileMenuToggle) {
    //     mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    // }
}

// Handle search functionality
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        renderProducts(products);
        return;
    }
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filteredProducts);
    
    // Show search results message
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: #666;">
                <h3>No products found for "${searchTerm}"</h3>
                <p>Try searching with different keywords.</p>
            </div>
        `;
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Performance: Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    // This would be used for lazy loading if we set data-src instead of src
    // document.querySelectorAll('img[data-src]').forEach(img => {
    //     imageObserver.observe(img);
    // });
}

// Setup scroll-triggered animations
function setupScrollAnimations() {
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe footer sections for animation
        document.querySelectorAll('.footer-section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'all 0.6s ease';
            observer.observe(section);
        });
    }
}

// Add some easter eggs and enhanced interactions
function addEasterEggs() {
    // Logo click animation
    const logo = document.querySelector('.logo h1');
    if (logo) {
        logo.addEventListener('click', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 300);
        });
    }
    
    // Search bar focus effects
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.2s ease';
        });
        
        searchInput.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    }
}
