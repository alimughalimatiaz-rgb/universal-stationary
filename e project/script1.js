// --- 1. Product Data ---
const products = [
    { id: 'p1', name: 'Premium Pen Set', price: 4.99, image: './images/p1.jpg', details: 'A luxurious set of gel and ballpoint pens for smooth writing. Ideal for professionals.' },
    { id: 'p2', name: 'Classic Notebook', price: 6.49, image: './images/p14.webp', details: 'A-5 size, 200 pages, ruled, high-quality ivory paper, perfect for journaling and notes.' },
    { id: 'p3', name: 'Color Pencil Set', price: 8.99, image: './images/p15.webp', details: 'Set of 24 vibrant, non-toxic, and break-resistant color pencils for all art projects.' },
    { id: 'p4', name: 'Highlighters Pack', price: 7.25, image: './images/p18.webp', details: 'Pack of 6 pastel-colored, smudge-proof highlighters with a chiseled tip.' },
    { id: 'p5', name: 'File Folder Set', price: 5.99, image: './images/p20.jpg', details: 'Set of 10 durable, brightly colored file folders for easy document organization.' },
    { id: 'p6', name: '2025 Planner', price: 11.49, image: '/images/planner1.jpg', details: 'A comprehensive weekly and monthly planner with a hard cover and motivational quotes.' },
    { id: 'p7', name: 'Scientific Calculator', price: 13.99, image: './images/p22.jpg', details: 'Advanced calculator with 240 functions, perfect for high school and university students.' },
    { id: 'p8', name: 'Sticky Notes', price: 3.49, image: './images/p29.jpg', details: 'Pack of 5 pads (50 sheets each) in different colors, super sticky and easy to use.' },
    { id: 'p9', name: 'Desk Organizer', price: 16.99, image: './images/p23.jpg', details: 'Multi-compartment wooden organizer for pens, paper clips, and small stationery items.' },
    { id: 'p10', name: 'Document Folders', price: 4.99, image: './images/p26.jpeg', details: 'Set of 5 plastic, waterproof folders with snap closure for secure document storage.' },
    { id: 'p11', name: 'Paper Clip Box', price: 2.25, image: './images/p27.jpg', details: 'Large box of 500 standard silver paper clips, essential for any office.' },
    { id: 'p12', name: 'Executive Gift Set', price: 19.49, image: '/images/gif.webp', details: 'A premium gift set including a metal pen, leather notebook, and a business card holder.' },
    { id: 'p13', name: 'Sharp Scissors', price: 4.49, image: './images/p28.jpg', details: 'Ergonomically designed, stainless steel blade scissors for clean, precise cuts.' },
    { id: 'p14', name: 'Eco Stationery', price: 9.99, image: '/images/echo.jpg', details: 'Set of environmentally friendly stationery made from recycled and sustainable materials.' },
    { id: 'p15', name: 'Pencil Box', price: 6.75, image: './images/p30.jpg', details: 'Large capacity, durable plastic pencil box with separate trays for organization.' },
    { id: 'p16', name: 'Art Paint Set', price: 12.99, image: './images/p31.jpg', details: 'A complete set of 12 acrylic paint tubes with 3 brushes, perfect for canvas painting.' },
    { id: 'p17', name: 'Office Stapler', price: 5.99, image: './images/p32.jpg', details: 'Heavy-duty metal stapler with a capacity of 20 sheets, includes a box of staples.' },
    { id: 'p18', name: 'Clipboard', price: 3.99, image: './images/p33.jpg', details: 'Standard letter-size clipboard with a strong, low-profile clip for secure document handling.' },
    { id: 'p19', name: 'Binders', price: 8.49, image: '/images/Binders.webp', details: 'Set of 3 A4 ring binders with clear pockets for front cover customization.' },
    { id: 'p20', name: 'Tape Dispenser', price: 4.25, image: '/images/Tape Dispenser.webp', details: 'Weighted desk tape dispenser with a serrated cutter, includes one roll of clear tape.' }
];

// --- 2. Cart State and Handlers ---

// Use Local Storage for persistent cart data
let cart = JSON.parse(localStorage.getItem('stationeryCart')) || [];

function saveCart() {
    localStorage.setItem('stationeryCart', JSON.stringify(cart));
}

function updateCartStatus() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    // Assuming you add an element like <div id="cart-status"></div> to your HTML
    const cartStatusElement = document.getElementById('cart-status');
    if (cartStatusElement) {
        cartStatusElement.textContent = `Cart: ${totalItems} items`;
    }
}

window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);

    if (product) {
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
        }

        saveCart();
        updateCartStatus();
        alert(`${product.name} successfully added to cart! Total items in cart: ${cart.reduce((total, item) => total + item.quantity, 0)}`);
    }
}

// --- 3. Dynamic Product Detail Page Handler ---

window.showProductDetail = function(productId) {
    const product = products.find(p => p.id === productId);
    const mainContent = document.getElementById('product-grid-container').parentElement; // Get the parent section

    if (!product) {
        mainContent.innerHTML = '<h1>Product Not Found</h1><p>The selected product does not exist.</p>';
        return;
    }

    // Create the detailed view HTML
    mainContent.innerHTML = `
        <div style="display: flex; gap: 40px; max-width: 1000px; margin: 50px auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
            <div style="flex: 1;">
                <img src="${product.image}" alt="${product.name}" style="max-width: 100%; height: auto; border-radius: 8px;">
            </div>
            <div style="flex: 2;">
                <button onclick="window.location.reload()" style="background: #ccc; border: none; padding: 10px; cursor: pointer; margin-bottom: 20px;">
                    ← Back to Products
                </button>
                <h1>${product.name}</h1>
                <p style="font-size: 2em; color: #e94e77; margin: 15px 0 25px 0; font-weight: bold;">$${product.price.toFixed(2)}</p>
                <h2>Product Details</h2>
                <p style="line-height: 1.7; color: #666; font-size: 1.1em;">${product.details}</p>
                <button onclick="addToCart('${product.id}')" style="background-color: #28a745; color: white; border: none; padding: 15px 40px; font-size: 1.3em; border-radius: 5px; cursor: pointer; margin-top: 30px;">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    // Update the section title for visual confirmation
    document.querySelector('.section-title').textContent = 'Product Detail';
}

// --- 4. Initialization (Mapping HTML to JS Data) ---

document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.querySelector('.product-grid');
    if (gridContainer) {
        // Clear the existing static HTML content
        gridContainer.innerHTML = '';
        
        // Dynamically create product cards from the JavaScript data
        products.forEach(product => {
            const card = document.createElement('a');
            card.href = "#"; // Disable default navigation
            card.className = 'product-card';
            card.setAttribute('data-product-id', product.id);
            card.onclick = (e) => {
                e.preventDefault(); // Prevent page refresh
                showProductDetail(product.id);
            };

            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button onclick="event.stopPropagation(); event.preventDefault(); addToCart('${product.id}')">Add to Cart</button>
            `;
            gridContainer.appendChild(card);
        });
    }

    // Initialize cart status on page load
    updateCartStatus();
});