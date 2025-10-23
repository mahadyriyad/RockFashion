// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Sample shoe data with Bangladeshi Taka prices
const shoeData = {
    men: [
        { id: 1, name: "Classic Leather Oxford", price: 12999, discountPrice: 9999, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Premium leather oxford shoes for formal occasions.", badge: "Bestseller" },
        { id: 2, name: "Running Pro Sneakers", price: 8999, discountPrice: 6999, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "High-performance running shoes with cushion technology.", badge: "New" },
        { id: 3, name: "Casual Canvas Loafers", price: 5999, discountPrice: null, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Comfortable casual loafers for everyday wear.", badge: null },
        { id: 4, name: "Hiking Boots Pro", price: 14999, discountPrice: 11999, image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Durable hiking boots with waterproof technology.", badge: "Sale" },
        { id: 5, name: "Business Formal Shoes", price: 13999, discountPrice: null, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Elegant formal shoes for business meetings.", badge: null },
        { id: 6, name: "Athletic Training Shoes", price: 7999, discountPrice: 5999, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Versatile training shoes for gym and sports.", badge: "Limited" },
        { id: 7, name: "Summer Sandals", price: 4999, discountPrice: 3999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Comfortable sandals for warm weather.", badge: "Summer Sale" },
        { id: 8, name: "Winter Boots", price: 11999, discountPrice: 9999, image: "https://images.unsplash.com/photo-1520006403909-838d6b92c22e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Warm and waterproof boots for winter.", badge: "Winter Collection" }
    ],
    women: [
        { id: 9, name: "Elegant High Heels", price: 8999, discountPrice: 6999, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Stylish high heels for special occasions.", badge: "Bestseller" },
        { id: 10, name: "Comfort Ballet Flats", price: 4999, discountPrice: null, image: "https://images.unsplash.com/photo-1529810313689-1d6f75fd2250?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Classic ballet flats for everyday comfort.", badge: null },
        { id: 11, name: "Fashion Boots", price: 9999, discountPrice: 7999, image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Trendy boots for the fashion-forward woman.", badge: "New" },
        { id: 12, name: "Running Shoes Women", price: 7999, discountPrice: 5999, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Lightweight running shoes for women.", badge: "Sale" },
        { id: 13, name: "Wedding Heels", price: 12999, discountPrice: null, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Elegant heels perfect for weddings.", badge: null },
        { id: 14, name: "Casual Sneakers", price: 5999, discountPrice: 4999, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Comfortable sneakers for casual outings.", badge: "Popular" },
        { id: 15, name: "Summer Wedges", price: 6999, discountPrice: 5499, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Comfortable wedges for summer fashion.", badge: "Summer Sale" },
        { id: 16, name: "Ankle Boots", price: 8999, discountPrice: 7499, image: "https://images.unsplash.com/photo-1520006403909-838d6b92c22e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Stylish ankle boots for various occasions.", badge: "New Arrival" }
    ],
    kids: [
        { id: 17, name: "Kids Running Shoes", price: 3999, discountPrice: 2999, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Durable running shoes for active kids.", badge: "Bestseller" },
        { id: 18, name: "School Shoes", price: 3499, discountPrice: null, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Comfortable shoes for school days.", badge: null },
        { id: 19, name: "Kids Sandals", price: 2499, discountPrice: 1999, image: "https://images.unsplash.com/photo-1529810313689-1d6f75fd2250?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Fun sandals for summer play.", badge: "Summer Sale" },
        { id: 20, name: "Kids Boots", price: 4499, discountPrice: 3499, image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Warm boots for winter adventures.", badge: "Winter Collection" },
        { id: 21, name: "First Walkers", price: 2999, discountPrice: null, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Perfect shoes for toddlers learning to walk.", badge: null },
        { id: 22, name: "Kids Fashion Sneakers", price: 3999, discountPrice: 3199, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Trendy sneakers for fashion-conscious kids.", badge: "Popular" },
        { id: 23, name: "Water Shoes", price: 2299, discountPrice: 1899, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Perfect for beach and pool activities.", badge: "Summer Essential" },
        { id: 24, name: "Party Shoes", price: 3299, discountPrice: 2699, image: "https://images.unsplash.com/photo-1520006403909-838d6b92c22e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Elegant shoes for special occasions.", badge: "New" }
    ],
    elderly: [
        { id: 25, name: "Comfort Walking Shoes", price: 7999, discountPrice: 6499, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Extra comfortable shoes with arch support.", badge: "Bestseller" },
        { id: 26, name: "Orthopedic Slippers", price: 3999, discountPrice: null, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Comfortable slippers with orthopedic design.", badge: null },
        { id: 27, name: "Easy Slip-Ons", price: 6999, discountPrice: 5499, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Convenient slip-on shoes with easy wear design.", badge: "Elderly Favorite" },
        { id: 28, name: "Supportive Sandals", price: 4999, discountPrice: 3999, image: "https://images.unsplash.com/photo-1529810313689-1d6f75fd2250?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Sandals with extra support for all-day comfort.", badge: "Summer Comfort" },
        { id: 29, name: "Non-Slip House Shoes", price: 3499, discountPrice: null, image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Safe indoor shoes with non-slip soles.", badge: null },
        { id: 30, name: "Diabetic Shoes", price: 8999, discountPrice: 7499, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Specialty shoes designed for diabetic foot care.", badge: "Medical Grade" },
        { id: 31, name: "Warm Winter Slippers", price: 4499, discountPrice: 3699, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Cozy slippers for cold winter days.", badge: "Winter Comfort" },
        { id: 32, name: "Lightweight Walkers", price: 7499, discountPrice: 5999, image: "https://images.unsplash.com/photo-1520006403909-838d6b92c22e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", description: "Lightweight walking shoes for daily use.", badge: "Elderly Choice" }
    ]
};

// NEW FEATURES IMPLEMENTATION

// Hero Slider Functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.slider-dot');
const totalSlides = slides.length;

function showSlide(index) {
    // Hide all slides
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Show current slide
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    
    currentSlide = index;
}

function nextSlide() {
    let next = currentSlide + 1;
    if (next >= totalSlides) next = 0;
    showSlide(next);
}

function prevSlide() {
    let prev = currentSlide - 1;
    if (prev < 0) prev = totalSlides - 1;
    showSlide(prev);
}

// Auto slide every 5 seconds
let slideInterval = setInterval(nextSlide, 5000);

// Add event listeners to slider navigation
document.querySelector('.slider-next').addEventListener('click', () => {
    clearInterval(slideInterval);
    nextSlide();
    slideInterval = setInterval(nextSlide, 5000);
});

document.querySelector('.slider-prev').addEventListener('click', () => {
    clearInterval(slideInterval);
    prevSlide();
    slideInterval = setInterval(nextSlide, 5000);
});

// Add event listeners to dots
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearInterval(slideInterval);
        showSlide(index);
        slideInterval = setInterval(nextSlide, 5000);
    });
});

// Sales Timer Functionality
function updateSalesTimer() {
    const now = new Date();
    const endDate = new Date(now);
    endDate.setDate(now.getDate() + 3); // Sale ends in 3 days
    
    const timeDiff = endDate - now;
    
    if (timeDiff <= 0) {
        // Sale has ended
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }
    
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Update timer every second
setInterval(updateSalesTimer, 1000);
updateSalesTimer(); // Initial call

// Most Selling Products Grid
function generateMostSellingProducts() {
    const container = document.getElementById('mostSellingProducts');
    const allProducts = [...shoeData.men, ...shoeData.women, ...shoeData.kids, ...shoeData.elderly];
    const mostSelling = allProducts.sort(() => 0.5 - Math.random()).slice(0, 6); // Get 6 random products
    
    mostSelling.forEach((product, index) => {
        const discountBadge = product.discountPrice ? `<span class="badge bg-danger">${Math.round((1 - product.discountPrice/product.price) * 100)}% OFF</span>` : '';
        const priceDisplay = product.discountPrice 
            ? `<div class="shoe-card-price">৳${product.discountPrice.toLocaleString()} <del>৳${product.price.toLocaleString()}</del></div>`
            : `<div class="shoe-card-price">৳${product.price.toLocaleString()}</div>`;
        
        const productCard = `
            <div class="shoe-card" data-aos="fade-up" data-aos-delay="${(index % 3) * 100}">
                ${discountBadge}
                <div class="shoe-card-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="shoe-card-body">
                    <h5 class="shoe-card-title">${product.name}</h5>
                    <div class="product-rating">
                        <div class="rating-stars">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star-half-alt"></i>
                        </div>
                        <span class="rating-count">(${Math.floor(Math.random() * 100) + 1})</span>
                    </div>
                    <p class="shoe-card-text">${product.description}</p>
                    ${priceDisplay}
                    <button class="btn btn-shoe view-product" data-id="${product.id}">View Details</button>
                </div>
            </div>
        `;
        
        container.innerHTML += productCard;
    });

    // Add event listeners to view product buttons
    document.querySelectorAll('.view-product').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            openProductDetails(id);
        });
    });
}

// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
darkModeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    const icon = darkModeToggle.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});

// Wishlist Functionality
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistCount = document.getElementById('wishlistCount');

function updateWishlistCount() {
    wishlistCount.textContent = wishlist.length;
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Shopping Cart Functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

function updateCartCount() {
    cartCount.textContent = cart.length;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    updateCheckoutSummary();
}

function updateCartDisplay() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center">Your cart is empty</p>';
        cartTotal.textContent = '৳0.00';
        return;
    }

    let total = 0;
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        total += item.price;
        const cartItem = document.createElement('div');
        cartItem.className = 'd-flex align-items-center mb-3';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
            <div class="ms-3 flex-grow-1">
                <h6 class="mb-0">${item.name}</h6>
                <p class="mb-0">৳${item.price.toLocaleString()}</p>
            </div>
            <button class="btn btn-sm btn-outline-danger remove-from-cart" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = `৳${total.toLocaleString()}`;
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-from-cart').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            cart = cart.filter(item => item.id !== id);
            updateCartCount();
        });
    });
}

// Update Checkout Summary
function updateCheckoutSummary() {
    const orderSummary = document.getElementById('checkoutOrderSummary');
    const subtotal = document.getElementById('checkoutSubtotal');
    const shipping = document.getElementById('checkoutShipping');
    const tax = document.getElementById('checkoutTax');
    const total = document.getElementById('checkoutTotal');
    
    if (cart.length === 0) {
        orderSummary.innerHTML = '<p class="text-center">Your cart is empty</p>';
        subtotal.textContent = '৳0.00';
        shipping.textContent = '৳0.00';
        tax.textContent = '৳0.00';
        total.textContent = '৳0.00';
        return;
    }
    
    let cartTotal = 0;
    orderSummary.innerHTML = '';
    
    cart.forEach(item => {
        cartTotal += item.price;
        const orderItem = document.createElement('div');
        orderItem.className = 'summary-item';
        orderItem.innerHTML = `
            <span>${item.name}</span>
            <span>৳${item.price.toLocaleString()}</span>
        `;
        orderSummary.appendChild(orderItem);
    });
    
    const shippingCost = 0; // Free shipping for now
    const taxAmount = cartTotal * 0.05; // 5% tax
    
    subtotal.textContent = `৳${cartTotal.toLocaleString()}`;
    shipping.textContent = `৳${shippingCost.toLocaleString()}`;
    tax.textContent = `৳${taxAmount.toLocaleString()}`;
    total.textContent = `৳${(cartTotal + shippingCost + taxAmount).toLocaleString()}`;
}

cartBtn.addEventListener('click', function() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('show');
});

closeCart.addEventListener('click', function() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('show');
});

cartOverlay.addEventListener('click', function() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('show');
});

// Checkout Functionality
checkoutBtn.addEventListener('click', function() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Close cart sidebar
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('show');
    
    // Show checkout modal
    const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    checkoutModal.show();
});

// Checkout Process Navigation
document.getElementById('continueToPayment').addEventListener('click', function() {
    document.querySelector('.checkout-steps .step-active').classList.remove('step-active');
    document.querySelectorAll('.checkout-step')[1].classList.add('step-active');
    document.querySelector('.checkout-form-section').style.display = 'none';
    document.getElementById('paymentSection').style.display = 'block';
});

document.getElementById('backToShipping').addEventListener('click', function() {
    document.querySelector('.checkout-steps .step-active').classList.remove('step-active');
    document.querySelectorAll('.checkout-step')[0].classList.add('step-active');
    document.getElementById('paymentSection').style.display = 'none';
    document.querySelector('.checkout-form-section').style.display = 'block';
});

// Place Order
document.getElementById('placeOrder').addEventListener('click', function() {
    // Validate payment details
    const cardNumber = document.getElementById('cardNumber').value;
    const cardName = document.getElementById('cardName').value;
    const expiryDate = document.getElementById('expiryDate').value;
    const cvv = document.getElementById('cvv').value;
    
    if (!cardNumber || !cardName || !expiryDate || !cvv) {
        alert('Please fill in all payment details');
        return;
    }
    
    // Close checkout modal
    const checkoutModal = bootstrap.Modal.getInstance(document.getElementById('checkoutModal'));
    checkoutModal.hide();
    
    // Show order confirmation modal
    const orderSummary = document.getElementById('orderSummary');
    const orderTotal = document.getElementById('orderTotal');
    
    // Clear previous order summary
    orderSummary.innerHTML = '';
    
    let total = 0;
    
    // Add items to order summary
    cart.forEach(item => {
        total += item.price;
        const orderItem = document.createElement('div');
        orderItem.className = 'order-details-item';
        orderItem.innerHTML = `
            <span>${item.name}</span>
            <span>৳${item.price.toLocaleString()}</span>
        `;
        orderSummary.appendChild(orderItem);
    });
    
    orderTotal.textContent = `৳${total.toLocaleString()}`;
    
    // Show confirmation modal
    const orderConfirmationModal = new bootstrap.Modal(document.getElementById('orderConfirmationModal'));
    orderConfirmationModal.show();
    
    // Clear cart after order confirmation
    cart = [];
    updateCartCount();
});

// Promo Code Functionality
const promoCode = document.getElementById('promoCode');
const applyPromo = document.getElementById('applyPromo');
const promoMessage = document.getElementById('promoMessage');

applyPromo.addEventListener('click', function() {
    const code = promoCode.value.trim().toUpperCase();
    const validCodes = {
        'WELCOME10': 10,
        'FIRST15': 15,
        'SAVE20': 20
    };
    
    if (validCodes[code]) {
        const discount = validCodes[code];
        promoMessage.innerHTML = `<span class="text-success">Success! ${discount}% discount applied!</span>`;
        
        // Update cart total with discount
        let total = cart.reduce((sum, item) => sum + item.price, 0);
        const discountedTotal = total * (1 - discount/100);
        cartTotal.textContent = `৳${discountedTotal.toLocaleString()}`;
        
        // Disable the input and button
        promoCode.disabled = true;
        applyPromo.disabled = true;
    } else {
        promoMessage.innerHTML = '<span class="text-danger">Invalid promo code. Please try again.</span>';
    }
});

// Back to Top Button
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Newsletter Popup
const newsletterPopup = document.getElementById('newsletterPopup');
const closeNewsletter = document.getElementById('closeNewsletter');
const dontShowAgain = document.getElementById('dontShowAgain');

// Show newsletter popup after 5 seconds
setTimeout(() => {
    if (!localStorage.getItem('newsletterClosed')) {
        newsletterPopup.style.display = 'block';
    }
}, 5000);

closeNewsletter.addEventListener('click', function() {
    newsletterPopup.style.display = 'none';
    if (dontShowAgain.checked) {
        localStorage.setItem('newsletterClosed', 'true');
    }
});

// Product Details Functionality
function openProductDetails(productId) {
    // Find the product in our data
    const allProducts = [...shoeData.men, ...shoeData.women, ...shoeData.kids, ...shoeData.elderly];
    const product = allProducts.find(p => p.id === productId);
    
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    // Set product details in the modal
    document.getElementById('productDetailsTitle').textContent = product.name;
    document.getElementById('productDetailsImage').src = product.image;
    document.getElementById('productDetailsName').textContent = product.name;
    document.getElementById('productDetailsDescription').textContent = product.description;
    
    const priceElement = document.getElementById('productDetailsPrice');
    if (product.discountPrice) {
        priceElement.innerHTML = `৳${product.discountPrice.toLocaleString()} <del>৳${product.price.toLocaleString()}</del>`;
    } else {
        priceElement.innerHTML = `৳${product.price.toLocaleString()}`;
    }
    
    // Set product ID for the add to cart button
    document.querySelector('.add-to-cart-details').setAttribute('data-id', product.id);
    
    // Show the modal
    const productDetailsModal = new bootstrap.Modal(document.getElementById('productDetailsModal'));
    productDetailsModal.show();
}

// Product Quick View
function openQuickView(shoe) {
    document.getElementById('quickViewTitle').textContent = shoe.name;
    document.getElementById('quickViewImage').src = shoe.image;
    document.getElementById('quickViewName').textContent = shoe.name;
    document.getElementById('quickViewDescription').textContent = shoe.description;
    
    const priceElement = document.getElementById('quickViewPrice');
    if (shoe.discountPrice) {
        priceElement.innerHTML = `৳${shoe.discountPrice.toLocaleString()} <del>৳${shoe.price.toLocaleString()}</del>`;
    } else {
        priceElement.innerHTML = `৳${shoe.price.toLocaleString()}`;
    }
    
    const quickViewModal = new bootstrap.Modal(document.getElementById('quickViewModal'));
    quickViewModal.show();
}

// Size Options Selection
document.querySelectorAll('.size-option').forEach(option => {
    option.addEventListener('click', function() {
        document.querySelectorAll('.size-option').forEach(opt => opt.classList.remove('active'));
        this.classList.add('active');
    });
});

// Color Customizer
document.querySelectorAll('.customizer-option').forEach(option => {
    option.addEventListener('click', function() {
        document.querySelectorAll('.customizer-option').forEach(opt => opt.classList.remove('active'));
        this.classList.add('active');
    });
});

// Search Functionality
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    document.querySelectorAll('.shoe-card').forEach(card => {
        const title = card.querySelector('.shoe-card-title').textContent.toLowerCase();
        if (title.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Price Filter
const priceRange = document.getElementById('priceRange');
const progressBar = document.querySelector('.progress-bar');

priceRange.addEventListener('input', function() {
    const value = this.value;
    progressBar.style.width = `${(value / 20000) * 100}%`;
    
    document.querySelectorAll('.shoe-card').forEach(card => {
        const priceText = card.querySelector('.shoe-card-price').textContent;
        const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
        if (price <= value) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Sort Functionality
const sortSelect = document.getElementById('sortSelect');
sortSelect.addEventListener('change', function() {
    // This would typically sort the products based on the selected option
    // For this example, we'll just show an alert
    alert(`Products sorted by: ${this.options[this.selectedIndex].text}`);
});

// Image Zoom Functionality
document.querySelectorAll('.image-zoom').forEach(zoomContainer => {
    zoomContainer.addEventListener('click', function() {
        this.classList.toggle('zoomed');
    });
});

// Product Counter
document.querySelectorAll('.counter-btn').forEach(button => {
    button.addEventListener('click', function() {
        const input = this.parentElement.querySelector('.counter-input');
        let value = parseInt(input.value);
        
        if (this.classList.contains('plus')) {
            value = Math.min(value + 1, parseInt(input.max));
        } else if (this.classList.contains('minus')) {
            value = Math.max(value - 1, parseInt(input.min));
        }
        
        input.value = value;
    });
});

// Function to generate shoe cards
function generateShoeCards(category, containerId) {
    const container = document.getElementById(containerId);
    const shoes = shoeData[category];
    
    shoes.forEach((shoe, index) => {
        const discountBadge = shoe.discountPrice ? `<span class="badge bg-danger">${Math.round((1 - shoe.discountPrice/shoe.price) * 100)}% OFF</span>` : '';
        const specialBadge = shoe.badge ? `<span class="badge bg-warning">${shoe.badge}</span>` : '';
        const priceDisplay = shoe.discountPrice 
            ? `<div class="shoe-card-price">৳${shoe.discountPrice.toLocaleString()} <del>৳${shoe.price.toLocaleString()}</del></div>`
            : `<div class="shoe-card-price">৳${shoe.price.toLocaleString()}</div>`;
        
        // Check if shoe is in wishlist
        const isInWishlist = wishlist.some(item => item.id === shoe.id);
        const wishlistClass = isInWishlist ? 'active' : '';
        
        // Generate random badges for demonstration
        const randomBadges = [];
        if (Math.random() > 0.5) randomBadges.push('<span class="product-badge badge-new">New</span>');
        if (Math.random() > 0.7) randomBadges.push('<span class="product-badge badge-hot">Hot</span>');
        if (Math.random() > 0.8) randomBadges.push('<span class="product-badge badge-sale">Sale</span>');
        
        const card = `
            <div class="col-lg-3 col-md-4 col-sm-6" data-aos="fade-up" data-aos-delay="${(index % 4) * 100}">
                <div class="shoe-card">
                    ${discountBadge}
                    ${specialBadge}
                    <div class="product-badges">
                        ${randomBadges.join('')}
                    </div>
                    <button class="wishlist-btn ${wishlistClass}" data-id="${shoe.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                    <div class="shoe-card-img">
                        <img src="${shoe.image}" alt="${shoe.name}">
                    </div>
                    <div class="shoe-card-body">
                        <h5 class="shoe-card-title">${shoe.name}</h5>
                        <div class="product-rating">
                            <div class="rating-stars">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star-half-alt"></i>
                            </div>
                            <span class="rating-count">(${Math.floor(Math.random() * 100) + 1})</span>
                        </div>
                        <p class="shoe-card-text">${shoe.description}</p>
                        ${priceDisplay}
                        <div class="product-stock ${Math.random() > 0.2 ? 'stock-high' : 'stock-low'}">
                            <i class="fas ${Math.random() > 0.2 ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> 
                            ${Math.random() > 0.2 ? 'In Stock' : 'Low Stock'}
                        </div>
                        <button class="btn btn-shoe view-product" data-id="${shoe.id}">View Details</button>
                    </div>
                    <div class="quick-actions">
                        <button class="quick-action-btn quick-view" data-id="${shoe.id}">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="quick-action-btn compare" data-id="${shoe.id}">
                            <i class="fas fa-balance-scale"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML += card;
    });

    // Add event listeners to dynamically created elements
    document.querySelectorAll('.wishlist-btn').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const shoe = Object.values(shoeData).flat().find(s => s.id === id);
            
            if (this.classList.contains('active')) {
                // Remove from wishlist
                wishlist = wishlist.filter(item => item.id !== id);
                this.classList.remove('active');
            } else {
                // Add to wishlist
                wishlist.push(shoe);
                this.classList.add('active');
            }
            
            updateWishlistCount();
        });
    });

    document.querySelectorAll('.view-product').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            openProductDetails(id);
        });
    });

    document.querySelectorAll('.quick-view').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const shoe = Object.values(shoeData).flat().find(s => s.id === id);
            openQuickView(shoe);
        });
    });

    document.querySelectorAll('.compare').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            alert(`Product ${id} added to comparison!`);
            // In a real implementation, this would add the product to a comparison list
        });
    });
}

// Function to generate all products for the products grid
function generateAllProducts() {
    const container = document.getElementById('all-products');
    const allProducts = [...shoeData.men, ...shoeData.women, ...shoeData.kids, ...shoeData.elderly];
    
    allProducts.forEach((shoe, index) => {
        const discountBadge = shoe.discountPrice ? `<span class="badge bg-danger">${Math.round((1 - shoe.discountPrice/shoe.price) * 100)}% OFF</span>` : '';
        const specialBadge = shoe.badge ? `<span class="badge bg-warning">${shoe.badge}</span>` : '';
        const priceDisplay = shoe.discountPrice 
            ? `<div class="shoe-card-price">৳${shoe.discountPrice.toLocaleString()} <del>৳${shoe.price.toLocaleString()}</del></div>`
            : `<div class="shoe-card-price">৳${shoe.price.toLocaleString()}</div>`;
        
        // Check if shoe is in wishlist
        const isInWishlist = wishlist.some(item => item.id === shoe.id);
        const wishlistClass = isInWishlist ? 'active' : '';
        
        // Generate random badges for demonstration
        const randomBadges = [];
        if (Math.random() > 0.5) randomBadges.push('<span class="product-badge badge-new">New</span>');
        if (Math.random() > 0.7) randomBadges.push('<span class="product-badge badge-hot">Hot</span>');
        if (Math.random() > 0.8) randomBadges.push('<span class="product-badge badge-sale">Sale</span>');
        
        const card = `
            <div class="shoe-card" data-aos="fade-up" data-aos-delay="${(index % 3) * 100}">
                ${discountBadge}
                ${specialBadge}
                <div class="product-badges">
                    ${randomBadges.join('')}
                </div>
                <button class="wishlist-btn ${wishlistClass}" data-id="${shoe.id}">
                    <i class="fas fa-heart"></i>
                </button>
                <div class="shoe-card-img">
                    <img src="${shoe.image}" alt="${shoe.name}">
                </div>
                <div class="shoe-card-body">
                    <h5 class="shoe-card-title">${shoe.name}</h5>
                    <div class="product-rating">
                        <div class="rating-stars">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star-half-alt"></i>
                        </div>
                        <span class="rating-count">(${Math.floor(Math.random() * 100) + 1})</span>
                    </div>
                    <p class="shoe-card-text">${shoe.description}</p>
                    ${priceDisplay}
                    <div class="product-stock ${Math.random() > 0.2 ? 'stock-high' : 'stock-low'}">
                        <i class="fas ${Math.random() > 0.2 ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> 
                        ${Math.random() > 0.2 ? 'In Stock' : 'Low Stock'}
                    </div>
                    <button class="btn btn-shoe view-product" data-id="${shoe.id}">View Details</button>
                </div>
                <div class="quick-actions">
                    <button class="quick-action-btn quick-view" data-id="${shoe.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="quick-action-btn compare" data-id="${shoe.id}">
                        <i class="fas fa-balance-scale"></i>
                    </button>
                </div>
            </div>
        `;
        
        container.innerHTML += card;
    });

    // Add event listeners to dynamically created elements
    document.querySelectorAll('.wishlist-btn').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const shoe = Object.values(shoeData).flat().find(s => s.id === id);
            
            if (this.classList.contains('active')) {
                // Remove from wishlist
                wishlist = wishlist.filter(item => item.id !== id);
                this.classList.remove('active');
            } else {
                // Add to wishlist
                wishlist.push(shoe);
                this.classList.add('active');
            }
            
            updateWishlistCount();
        });
    });

    document.querySelectorAll('.view-product').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            openProductDetails(id);
        });
    });

    document.querySelectorAll('.quick-view').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            const shoe = Object.values(shoeData).flat().find(s => s.id === id);
            openQuickView(shoe);
        });
    });

    document.querySelectorAll('.compare').forEach(button => {
        button.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            alert(`Product ${id} added to comparison!`);
            // In a real implementation, this would add the product to a comparison list
        });
    });
}

// Add to Cart from Product Details
document.querySelector('.add-to-cart-details').addEventListener('click', function() {
    const id = parseInt(this.getAttribute('data-id'));
    const shoe = Object.values(shoeData).flat().find(s => s.id === id);
    
    cart.push(shoe);
    updateCartCount();
    
    // Show success message
    const originalText = this.innerHTML;
    this.innerHTML = '<span class="loading-spinner"></span> Added!';
    this.disabled = true;
    
    setTimeout(() => {
        this.innerHTML = originalText;
        this.disabled = false;
    }, 1500);
});

// Category Sidebar Functionality
document.querySelectorAll('.category-item').forEach(item => {
    item.addEventListener('click', function() {
        // Remove active class from all items
        document.querySelectorAll('.category-item').forEach(i => i.classList.remove('active'));
        
        // Add active class to clicked item
        this.classList.add('active');
        
        // In a real implementation, this would filter products by category
        const categoryName = this.querySelector('.category-name').textContent;
        alert(`Filtering by category: ${categoryName}`);
    });
});

// Address Selection
document.querySelectorAll('.address-card').forEach(card => {
    card.addEventListener('click', function() {
        document.querySelectorAll('.address-card').forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
    });
});

// Payment Method Selection
document.querySelectorAll('.payment-method-card').forEach(card => {
    card.addEventListener('click', function() {
        document.querySelectorAll('.payment-method-card').forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
    });
});

// Save Address
document.getElementById('saveAddress').addEventListener('click', function() {
    // In a real implementation, this would save the address to the user's account
    alert('Address saved successfully!');
    const addAddressModal = bootstrap.Modal.getInstance(document.getElementById('addAddressModal'));
    addAddressModal.hide();
});

// Generate shoe cards for each category
document.addEventListener('DOMContentLoaded', function() {
    generateShoeCards('men', 'men-shoes');
    generateShoeCards('women', 'women-shoes');
    generateShoeCards('kids', 'kids-shoes');
    generateShoeCards('elderly', 'elderly-shoes');
    generateMostSellingProducts();
    generateAllProducts();
    updateWishlistCount();
    updateCartCount();

    // Chatbot functionality
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');

    chatbotToggle.addEventListener('click', function() {
        chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
    });

    chatbotSend.addEventListener('click', sendMessage);
    chatbotInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (message) {
            // Add user message
            addMessage(message, 'user');
            chatbotInput.value = '';
            
            // Simulate bot response
            setTimeout(() => {
                const botResponse = getBotResponse(message);
                addMessage(botResponse, 'bot');
            }, 500);
        }
    }

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
        messageDiv.textContent = text;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function getBotResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
            return "Hello! How can I assist you with your shoe shopping today?";
        } else if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
            return "Our prices vary depending on the style and category. You can check the current prices on each product card. We also have regular discounts and sales!";
        } else if (lowerMessage.includes('discount') || lowerMessage.includes('sale')) {
            return "We have several ongoing discounts! Check our Discounts section for current offers, or look for products with sale badges.";
        } else if (lowerMessage.includes('size') || lowerMessage.includes('fit')) {
            return "We offer a wide range of sizes. You can find size guides on each product page. If you need assistance with sizing, feel free to ask about a specific product!";
        } else if (lowerMessage.includes('return') || lowerMessage.includes('exchange')) {
            return "We have a 30-day return policy for unworn items in original packaging. Exchanges are free within 60 days of purchase.";
        } else if (lowerMessage.includes('shipping') || lowerMessage.includes('delivery')) {
            return "We offer free standard shipping on orders over ৳1000. Express shipping is available for an additional fee. Delivery typically takes 3-5 business days within Bangladesh.";
        } else if (lowerMessage.includes('payment') || lowerMessage.includes('pay')) {
            return "We accept all major credit cards, bKash, Nagad, Rocket, and cash on delivery. All payments are secure and encrypted.";
        } else {
            return "I'm here to help with any questions about our shoes, sizes, prices, or policies. What would you like to know?";
        }
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background change on scroll
    window.addEventListener('scroll', function() {
        const navbarTop = document.querySelector('.navbar-top');
        const navbarBottom = document.querySelector('.navbar-bottom');
        if (window.scrollY > 50) {
            navbarTop.style.background = document.body.classList.contains('dark-mode') 
                ? 'rgba(30, 30, 30, 0.98)' 
                : 'rgba(255, 255, 255, 0.98)';
            navbarBottom.style.background = document.body.classList.contains('dark-mode') 
                ? 'rgba(30, 30, 30, 0.98)' 
                : 'rgba(255, 255, 255, 0.98)';
            navbarTop.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
            navbarBottom.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            navbarTop.style.background = document.body.classList.contains('dark-mode')
                ? 'rgba(30, 30, 30, 0.95)'
                : 'rgba(255, 255, 255, 0.95)';
            navbarBottom.style.background = document.body.classList.contains('dark-mode')
                ? 'rgba(30, 30, 30, 0.95)'
                : 'rgba(255, 255, 255, 0.95)';
            navbarTop.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
            navbarBottom.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }
    });

    // Authentication Form Handling
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Login functionality would be implemented here!');
        // In a real implementation, this would send a request to the server
        const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        loginModal.hide();
    });

    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Registration functionality would be implemented here!');
        // In a real implementation, this would send a request to the server
        const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
        registerModal.hide();
    });

    document.getElementById('forgotPasswordForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Password reset link would be sent to your email!');
        // In a real implementation, this would send a request to the server
        const forgotPasswordModal = bootstrap.Modal.getInstance(document.getElementById('forgotPasswordModal'));
        forgotPasswordModal.hide();
    });

    // Social Login Buttons
    document.querySelectorAll('.social-btn').forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.textContent.trim();
            alert(`${platform} login would be implemented here!`);
        });
    });
});