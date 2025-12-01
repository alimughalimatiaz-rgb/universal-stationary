document.addEventListener('DOMContentLoaded', () => {

    // --- Global Data and Local Storage Setup ---
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    let wishlistItems = JSON.parse(localStorage.getItem('wishlistItems')) || [];

    function saveCart() { localStorage.setItem('cartItems', JSON.stringify(cartItems)); }
    function saveWishlist() { localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems)); }

    // Product Data (40 Items)
    const productNames = [
        "Deluxe Gel Pen Set", "A5 Leather Journal", "Metallic Sketch Pencils", "Vibrant Highlighter Pack",
        "Desk Organizer Cube", "Erasable Marker Kit", "Pastel Sticky Notes", "Crystal Ballpoint Pen",
        "Geometric Stencil Set", "High-Quality A4 Paper", "Compact Stapler & Pins", "Retro Fountain Pen",
        "Calligraphy Beginner Kit", "3-Hole Punch Heavy Duty", "Clip Board Wooden", "Glitter Glue Tubes",
        "Self-Healing Cutting Mat", "Precision Ruler Set", "Washi Tape Collection", "Correction Fluid Pen",
        "Executive Planner 2026", "Colorful Binder Clips", "Acrylic Paint Set 12pc", "Mechanical Pencil Pro",
        "Rubber Stamp Kit", "Mini Whiteboard Set", "Watercolor Brush Pens", "USB Powered Desk Lamp",
        "Glow in the Dark Ink", "Notebook Dividers Set", "Laminated ID Holders", "Large Map Pins Box",
        "Paper Shredder Mini", "Ergonomic Scissor Pair", "File Folder Variety", "Vintage Sealing Wax Kit",
        "Digital Smart Notebook", "Flexible Desk Mat", "Premium Pencil Sharpener", "Magnetic Push Pins","Vintage Sealing Wax Kit"
    ];

















    

    const products = [];
    for (let i = 0; i < 40; i++) {
        products.push({
            id: i + 1,
            name: productNames[i % productNames.length] + ` (P${i + 1})`,
            price: (500 + i * 25),
            description: `This is the deluxe kit number P${i + 1}. ${productNames[i % productNames.length]} is essential for the modern workspace. It is built with high durability and a sleek finish.`,
            imageUrl: `https://picsum.photos/id/${200 + i}/350/250`
        });
    }

    // --- Element Selection & Global Functions ---
    const navToggle = document.getElementById('navToggle');
    const navContainer = document.getElementById('navContainer');
    const dropdownItem = document.querySelector('.dropdown');
    const dropdownLink = document.querySelector('.dropdown-link');
    const productGrid = document.getElementById('productGrid');
    const productModal = document.getElementById('productModal');
    const closeModalBtn = document.getElementById('closeModal');
    const modalContent = document.getElementById('modalContent');
    const notificationPopup = document.getElementById('notificationPopup');
    const notificationMessage = document.getElementById('notificationMessage');














    


    // 1. Update Navbar Badges (Global)
    window.updateNavbarBadges = function () {
        const cartBadge = document.getElementById('cartBadge');
        const wishlistBadge = document.getElementById('wishlistBadge');

        if (cartBadge) { cartBadge.textContent = cartItems.length; }
        if (wishlistBadge) { wishlistBadge.textContent = wishlistItems.length; }
    }
    updateNavbarBadges();

    // 2. Notification Popup (Global)
    function showNotification(message) {
        if (!notificationPopup) return;
        notificationMessage.innerHTML = message;
        notificationPopup.classList.remove('show');

        setTimeout(() => {
            notificationPopup.classList.add('show');
            setTimeout(() => { notificationPopup.classList.remove('show'); }, 3000);
        }, 10);
    }

    // --- Navbar & Modal Initialization (for index.html) ---

    // Navbar Toggle Logic
    if (navToggle && navContainer) {
        navToggle.addEventListener('click', () => {
            navContainer.classList.toggle('active');
        });
    }

    // Dropdown Logic
    if (dropdownLink && dropdownItem) {
        dropdownLink.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdownItem.classList.toggle('open');
            }
        });
    }

    // Product Grid Rendering (for index.html)
    function renderProducts() {
        if (!productGrid) return;
        productGrid.innerHTML = '';
        products.forEach(product => {
            const isWishlisted = wishlistItems.includes(product.id);
            const card = document.createElement('div');
            card.classList.add('product-card');
            card.setAttribute('data-id', product.id);

            card.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="price">₹${product.price.toLocaleString('en-IN')}</p>
                </div>
                <div class="product-actions">
                    <button class="action-btn add-to-cart" data-id="${product.id}">Add to Cart</button>
                    <button class="action-btn wishlist-btn" data-id="${product.id}" aria-label="Add to Wishlist">
                        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
            `;
            productGrid.appendChild(card);
        });
    }

    // Product Detail Popup Logic
    function openProductDetail(productId) {
        const product = products.find(p => p.id === productId);
        if (!product || !productModal) return;

        const isWishlisted = wishlistItems.includes(productId);

        modalContent.innerHTML = `
            <img src="${product.imageUrl.replace('350/250', '450/450')}" alt="${product.name}">
            <div class="details">
                <h2>${product.name}</h2>
                <p class="price">₹<span id="detail-price">${product.price.toLocaleString('en-IN')}</span></p>
                
                <div class="quantity-control">
                    <button class="qty-btn" id="decreaseQty">-</button>
                    <input type="number" id="quantity" value="1" min="1" max="10" data-base-price="${product.price}">
                    <button class="qty-btn" id="increaseQty">+</button>
                </div>
                
                <p class="description">${product.description}</p>
                
                <div class="action-buttons-detail">
                    <button class="action-btn add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="action-btn wishlist-btn" data-id="${product.id}">
                        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i> ${isWishlisted ? 'Added to Wishlist' : 'Add to Wishlist'}
                    </button>
                </div>
            </div>
        `;
        productModal.style.display = 'flex';
        closeModalBtn.focus();

        setupQuantityControls(product.price);
    }

    function setupQuantityControls(basePrice) {
        const qtyInput = document.getElementById('quantity');
        const priceDisplay = document.getElementById('detail-price');
        const increaseBtn = document.getElementById('increaseQty');
        const decreaseBtn = document.getElementById('decreaseQty');

        const updatePrice = (qty) => {
            const newPrice = basePrice * qty;
            priceDisplay.textContent = newPrice.toLocaleString('en-IN');
        };

        increaseBtn.addEventListener('click', () => {
            let qty = parseInt(qtyInput.value);
            if (qty < 10) { qtyInput.value = qty + 1; updatePrice(qty + 1); }
        });

        decreaseBtn.addEventListener('click', () => {
            let qty = parseInt(qtyInput.value);
            if (qty > 1) { qtyInput.value = qty - 1; updatePrice(qty - 1); }
        });
    }

    // Close Modal Events
    if (productModal && closeModalBtn) {
        closeModalBtn.addEventListener('click', () => { productModal.style.display = 'none'; });
        productModal.addEventListener('click', (e) => {
            if (e.target.id === 'productModal') { productModal.style.display = 'none'; }
        });
    }

    // --- Main Event Delegation (for adding to cart/wishlist) ---
    document.body.addEventListener('click', (e) => {
        const target = e.target.closest('.action-btn, .product-image');

        // Open Product Modal from Grid
        if (target && (target.classList.contains('product-image') || (target.closest('.product-card') && !target.closest('.action-btn')))) {
            const productId = parseInt(target.closest('.product-card').getAttribute('data-id'));
            openProductDetail(productId);
            return;
        }

        if (!target || !target.closest('[data-id]')) return;

        const productId = parseInt(target.closest('[data-id]').getAttribute('data-id'));
        const product = products.find(p => p.id === productId);
        if (!product) return;

        // Add to Cart Logic
        if (target.classList.contains('add-to-cart')) {
            const qty = document.getElementById('quantity') ? parseInt(document.getElementById('quantity').value) : 1;

            const existingItem = cartItems.find(item => item.id === productId);
            if (existingItem) {
                existingItem.qty += qty;
            } else {
                cartItems.push({ id: productId, qty: qty });
            }

            saveCart();
            updateNavbarBadges();
            showNotification(`✅ **${qty}x** '${product.name}' added to cart!`);

            if (productModal && productModal.style.display === 'flex') {
                productModal.style.display = 'none';
            }
            return;
        }

        // Wishlist Logic
        if (target.classList.contains('wishlist-btn')) {
            const icon = target.querySelector('i');
            const isWishlisted = icon.classList.contains('fas');

            if (isWishlisted) {
                // Remove from Wishlist
                wishlistItems = wishlistItems.filter(id => id !== productId);
                icon.classList.remove('fas');
                icon.classList.add('far');
                target.innerHTML = target.classList.contains('action-buttons-detail') ? '<i class="far fa-heart"></i> Add to Wishlist' : '<i class="far fa-heart"></i>';
                showNotification(`💔 **'${product.name}'** removed from Wishlist.`);
            } else {
                // Add to Wishlist
                wishlistItems.push(productId);
                icon.classList.remove('far');
                icon.classList.add('fas');
                target.innerHTML = target.classList.contains('action-buttons-detail') ? '<i class="fas fa-heart"></i> Added to Wishlist' : '<i class="fas fa-heart"></i>';
                showNotification(`❤️ **'${product.name}'** added to Wishlist!`);
            }
            saveWishlist();
            updateNavbarBadges();
            renderProducts();
            return;
        }
    });

    // --- Cart Page Functions (Global to work with inline buttons in cart.html) ---

    window.updateQuantity = function (productId, newQty) {
        const item = cartItems.find(item => item.id === productId);
        if (item && newQty > 0 && newQty <= 10) {
            item.qty = newQty;
            saveCart();
            renderCartPage();
        }
    }

    window.removeFromCart = function (productId) {
        cartItems = cartItems.filter(item => item.id !== productId);
        saveCart();
        updateNavbarBadges();
        renderCartPage();
        showNotification("🗑️ Item removed from cart.");
    }

    function updateCartTotals() {
        const shippingCost = 50;
        const subtotal = cartItems.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);
            return sum + (product ? product.price * item.qty : 0);
        }, 0);

        const grandTotal = subtotal + (subtotal > 0 ? shippingCost : 0);
        const hasItems = cartItems.length > 0;

        const subtotalEl = document.getElementById('cartSubtotal');
        const shippingEl = document.getElementById('cartShipping');
        const grandTotalEl = document.getElementById('cartGrandTotal');
        const checkoutBtnLink = document.getElementById('checkoutBtnLink');
        const emptyMessage = document.getElementById('emptyCartMessage');

        if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
        if (shippingEl) shippingEl.textContent = hasItems ? `₹${shippingCost}` : '₹0';
        if (grandTotalEl) grandTotalEl.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;

        // Disable/Enable Checkout button and update its appearance
        if (checkoutBtnLink) {
            if (hasItems) {
                checkoutBtnLink.style.pointerEvents = 'auto';
                checkoutBtnLink.style.opacity = '1';
                checkoutBtnLink.textContent = 'Proceed to Checkout';
            } else {
                checkoutBtnLink.style.pointerEvents = 'none';
                checkoutBtnLink.style.opacity = '0.6';
                checkoutBtnLink.textContent = 'Cart is Empty';
            }
        }

        if (emptyMessage) emptyMessage.style.display = hasItems ? 'none' : 'block';
    }

    window.renderCartPage = function () {
        const container = document.getElementById('cartItemsContainer');
        if (!container) return;

        container.innerHTML = '';

        if (cartItems.length === 0) {
            updateCartTotals();
            return;
        }

        cartItems.forEach(item => {
            const product = products.find(p => p.id === item.id);
            if (!product) return;
            const itemTotal = product.price * item.qty;

            const cartCard = document.createElement('div');
            cartCard.classList.add('cart-item-card');
            cartCard.setAttribute('data-id', product.id);

            cartCard.innerHTML = `
                <img src="${product.imageUrl.replace('350/250', '100/100')}" alt="${product.name}">
                <div class="item-details">
                    <h3>${product.name}</h3>
                    <p class="price">Price: ₹${product.price.toLocaleString('en-IN')}</p>
                </div>
                
                <div class="item-quantity-control">
                    <button class="qty-btn" onclick="updateQuantity(${product.id}, ${item.qty - 1})">-</button>
                    <input type="number" value="${item.qty}" min="1" max="10" readonly>
                    <button class="qty-btn" onclick="updateQuantity(${product.id}, ${item.qty + 1})">+</button>
                </div>
                
                <div class="item-total-price">₹${itemTotal.toLocaleString('en-IN')}</div>
                
                <button class="remove-item-btn" onclick="removeFromCart(${product.id})" aria-label="Remove item">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            container.appendChild(cartCard);
        });

        updateCartTotals();
    }

    // --- Wishlist Page Functions ---

    window.removeFromWishlist = function (productId) {
        wishlistItems = wishlistItems.filter(id => id !== productId);
        saveWishlist();
        updateNavbarBadges();
        renderWishlistPage();
        showNotification("💔 Item removed from Wishlist.");
    }

    window.renderWishlistPage = function () {
        const container = document.getElementById('wishlistGrid');
        if (!container) return;

        container.innerHTML = '';
        const emptyMessage = document.getElementById('emptyWishlistMessage');

        if (wishlistItems.length === 0) {
            container.style.display = 'none';
            if (emptyMessage) emptyMessage.style.display = 'block';
            return;
        }

        container.style.display = 'grid';
        if (emptyMessage) emptyMessage.style.display = 'none';

        wishlistItems.forEach(id => {
            const product = products.find(p => p.id === id);
            if (!product) return;

            const card = document.createElement('div');
            card.classList.add('product-card');
            card.setAttribute('data-id', product.id);

            card.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="price">₹${product.price.toLocaleString('en-IN')}</p>
                </div>
                <div class="product-actions">
                    <button class="action-btn add-to-cart" data-id="${product.id}"><i class="fas fa-shopping-cart"></i> Add to Cart</button>
                    <button class="action-btn remove-wishlist-btn" onclick="removeFromWishlist(${product.id})" aria-label="Remove from Wishlist">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // --- Checkout Page Functions ---

    window.initCheckout = function () {
        const form = document.getElementById('checkoutForm');
        const steps = document.querySelectorAll('.steps-progress .step');
        const sections = document.querySelectorAll('.checkout-section');
        const nextButtons = document.querySelectorAll('.next-btn');
        const prevButtons = document.querySelectorAll('.prev-btn');

        if (cartItems.length === 0) {
            const container = document.querySelector('.checkout-layout');
            if (container) {
                container.innerHTML = '<div class="empty-message">⚠️ **Your cart is empty.** Please add items before checking out. <a href="index.html">Go to Home</a></div>';
                return;
            }
        }

        function navigateTo(targetSectionId) {
            sections.forEach(section => section.classList.remove('active'));
            steps.forEach(step => step.classList.remove('active'));

            const targetSection = document.getElementById(targetSectionId);
            targetSection.classList.add('active');

            let activeFound = false;
            steps.forEach(step => {
                const stepName = step.id.replace('step', '');
                if (targetSectionId.includes(stepName)) {
                    step.classList.add('active');
                    activeFound = true;
                } else if (!activeFound) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });

            const formContainer = document.querySelector('.checkout-form-container');
            if (formContainer) {
                formContainer.scrollIntoView({ behavior: 'smooth' });
            }

            if (targetSectionId === 'sectionReview') {
                populateReviewSection();
            }
        }

        nextButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const nextSectionId = btn.getAttribute('data-next');
                const currentSection = btn.closest('.checkout-section');

                if (currentSection.id === 'sectionShipping' && !validateShipping()) {
                    return;
                }

                navigateTo(nextSectionId);
            });
        });

        prevButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const prevSectionId = btn.getAttribute('data-prev');
                navigateTo(prevSectionId);
            });
        });

        function validateShipping() {
            const requiredInputs = document.querySelectorAll('#sectionShipping input[required]');
            let allValid = true;
            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    input.style.borderColor = 'var(--price-color)';
                    allValid = false;
                } else {
                    input.style.borderColor = '#ccc';
                }
            });
            if (!allValid) {
                alert('Please fill in all required shipping details.');
            }
            return allValid;
        }

        function populateReviewSection() {
            const fullName = document.getElementById('fullName').value;
            const address1 = document.getElementById('address1').value;
            const city = document.getElementById('city').value;
            const zipCode = document.getElementById('zipCode').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;

            document.getElementById('reviewShippingAddress').innerHTML =
                `**${fullName}**<br>${address1}, ${city} - ${zipCode}<br>Email: ${email}<br>Phone: ${phone}`;

            const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
            document.getElementById('reviewPaymentMethod').textContent = paymentMethod;

            const reviewItemsList = document.getElementById('reviewItemsList');
            reviewItemsList.innerHTML = '';

            cartItems.forEach(item => {
                const product = products.find(p => p.id === item.id);
                if (product) {
                    const itemDiv = document.createElement('div');
                    itemDiv.classList.add('review-item');
                    itemDiv.innerHTML = `
                        <span class="review-item-name">${product.name} (x${item.qty})</span>
                        <span class="review-item-price">₹${(product.price * item.qty).toLocaleString('en-IN')}</span>
                    `;
                    reviewItemsList.appendChild(itemDiv);
                }
            });
        }

        function updateCheckoutSummary() {
            const shippingCost = 50;
            const subtotal = cartItems.reduce((sum, item) => {
                const product = products.find(p => p.id === item.id);
                return sum + (product ? product.price * item.qty : 0);
            }, 0);

            const grandTotal = subtotal + (subtotal > 0 ? shippingCost : 0);

            document.getElementById('checkoutSubtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
            document.getElementById('checkoutShipping').textContent = subtotal > 0 ? `₹${shippingCost}` : '₹0';
            document.getElementById('checkoutGrandTotal').textContent = `₹${grandTotal.toLocaleString('en-IN')}`;

            const summaryItemsContainer = document.getElementById('checkoutSummaryItems');
            summaryItemsContainer.innerHTML = '';

            cartItems.forEach(item => {
                const product = products.find(p => p.id === item.id);
                if (product) {
                    const itemDiv = document.createElement('div');
                    itemDiv.classList.add('summary-item');
                    itemDiv.innerHTML = `
                        <span>${product.name.substring(0, 20)}...</span>
                        <span>x${item.qty}</span>
                     `;
                    summaryItemsContainer.appendChild(itemDiv);
                }
            });
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            alert(`🎉 Order Placed Successfully! (Order of ${cartItems.length} items)\n\nGrand Total: ${document.getElementById('checkoutGrandTotal').textContent}\n\nThank you for shopping with Elegance Stationery!`);

            cartItems = [];
            saveCart();

            window.location.href = 'index(1).html';
        });

        updateCheckoutSummary();
        navigateTo('sectionShipping');
    }

    // Initial render for index page
    renderProducts();
});





