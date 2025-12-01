document.addEventListener('DOMContentLoaded', () => {

    const productGrid = document.querySelector('.product-grid');
    const productCards = Array.from(document.querySelectorAll('.product-card'));
    const sortSelect = document.getElementById('sort');
    const applyFilterBtn = document.querySelector('.apply-filter-btn');
    const filterForm = document.getElementById('filter-form');
    const sidebar = document.querySelector('.sidebar-filter');
    const filterTitle = document.querySelector('.filter-title');

    // --- 0. Data Initialization ---
    // Extract data once from the DOM
    const productsData = productCards.map(card => {
        return {
            element: card,
            // Get price from the data attribute for accurate numerical comparison
            price: parseFloat(card.dataset.priceVal), 
            type: card.dataset.type,        
            color: card.dataset.color,      
            popularity: parseInt(card.dataset.popularity || 0) 
        };
    });

    // --- 1. Filter Logic Core Function ---
    const applyFiltersAndSort = () => {
        
        // --- A. Collect Filter Criteria ---
        const checkedTypes = Array.from(filterForm.querySelectorAll('input[type="checkbox"]:checked'))
            .map(input => input.value); 
            
        const selectedPriceRange = filterForm.querySelector('input[name="price"]:checked').value;
        
        const selectedColorSwatch = filterForm.querySelector('.color-swatch.active');
        const selectedColor = selectedColorSwatch ? selectedColorSwatch.title : 'all';


        // --- B. Filtering Process ---
        let filteredProducts = productsData.filter(product => {
            
            // 1. Type Filtering (If no types are selected, all types pass)
            const passesType = checkedTypes.length === 0 || checkedTypes.includes(product.type);
            
            // 2. Price Filtering
            let passesPrice = true;
            if (selectedPriceRange !== 'all') {
                const [minStr, maxStr] = selectedPriceRange.split('-');
                const min = parseFloat(minStr);
                // Use a very high number for max if it's 'infinity' (e.g., 500+)
                const max = maxStr === 'infinity' ? Infinity : parseFloat(maxStr);
                
                passesPrice = product.price >= min && product.price <= max;
            }

            // 3. Color Filtering
            const passesColor = selectedColor === 'all' || product.color === selectedColor;
            
            return passesType && passesPrice && passesColor;
        });


        // --- C. Sorting Process ---
        const sortBy = sortSelect.value;
        
        filteredProducts.sort((a, b) => {
            if (sortBy === 'low-price') {
                return a.price - b.price;
            } else if (sortBy === 'high-price') {
                return b.price - a.price;
            } else if (sortBy === 'popular') {
                return b.popularity - a.popularity; // Descending for popularity
            }
            return 0;
        });

        // --- D. Update DOM (Show/Hide products and Update Count) ---
        productGrid.innerHTML = ''; // Clear the current grid
        const visibleCount = filteredProducts.length;

        // Append the sorted, filtered products back to the grid
        filteredProducts.forEach(product => {
            // Re-append the original element to maintain the sorted order
            productGrid.appendChild(product.element); 
            // Ensure visibility (though filtering already handles this)
            product.element.style.display = 'block';
        });

        // Hide non-matching products that were not appended
        productsData.forEach(product => {
             if (!filteredProducts.includes(product)) {
                product.element.style.display = 'none';
             }
        });

        // Update Button Text
        applyFilterBtn.textContent = `Search (${visibleCount} Results)`;
        applyFilterBtn.style.backgroundColor = '#28a745';
        
        // Console feedback for high-level debugging
        console.log(`Showing ${visibleCount} products. Sorted by ${sortBy}.`);
    };

    // --- 2. Event Listeners Setup ---
    
    // a) Run filters on 'Apply' button submission
    filterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        applyFilterBtn.textContent = 'Filtering...';
        applyFilterBtn.style.backgroundColor = '#4a90e2';
        setTimeout(applyFiltersAndSort, 500); 
    });

    // b) Re-sort whenever the sort dropdown changes
    sortSelect.addEventListener('change', applyFiltersAndSort); 
    
    // c) Color Swatch Active State and prepare for filter
    document.querySelectorAll('.color-swatch').forEach(swatch => {
        swatch.addEventListener('click', () => {
            // Remove 'active' from all
            document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
            // Add 'active' to the clicked swatch
            swatch.classList.add('active');
            
            // Re-run filter automatically after color change for instant feedback (optional)
            // applyFiltersAndSort(); 
        });
    });

    // d) Sidebar Toggle for Mobile (using CSS class)
    filterTitle.addEventListener('click', () => {
        if (window.innerWidth < 992) {
            sidebar.classList.toggle('active');
        }
    });

    // Run filters once on load to establish the initial sorted order (Popularity)
    applyFiltersAndSort();
});


















