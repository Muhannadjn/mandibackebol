// Menu data - easy to update for future changes
const menuData = {
    pizzas: {
        klassiska: [
            { name: "Margherita", price: "från 88 kr", description: "Ingredienser: Tomatsås, ost. (Pizzasallad ingår)" },
            { name: "Fungi", price: "från 95 kr", description: "Ingredienser: Tomatsås, ost, champinjoner. (Pizzasallad ingår)" },
            { name: "Vesuvio", price: "från 95 kr", description: "Ingredienser: Tomatsås, ost, skinka. (Pizzasallad ingår)" },
            { name: "Hawaii", price: "från 98 kr", description: "Ingredienser: Tomatsås, ost, skinka, ananas. (Pizzasallad ingår)" },
            { name: "Capricciosa", price: "från 98 kr", description: "Ingredienser: Tomatsås, ost, skinka, champinjoner. (Pizzasallad ingår)" },
            { name: "Fyra Ostar", price: "från 98 kr", description: "Ingredienser: Tomatsås, pizzaost, gorgonzola, mozzarella, vittost. (Pizzasallad ingår)" },
            { name: "Al Tono", price: "från 98 kr", description: "Ingredienser: Tomatsås, ost, tonfisk, valfri sås. (Pizzasallad ingår)" },
            { name: "Salami", price: "från 108 kr", description: "Ingredienser: Tomatsås, ost, salami, feferoni. (Pizzasallad ingår)" },
            { name: "Rimini", price: "från 108 kr", description: "Ingredienser: Tomatsås, ost, skinka, krabbfiske. (Pizzasallad ingår)" },
            { name: "Venezia", price: "från 108 kr", description: "Ingredienser: Tomatsås, ost, skinka, tonfisk. (Pizzasallad ingår)" },
            { name: "Marinara", price: "från 108 kr", description: "Ingredienser: Tomatsås, ost, räkor, musslor. (Pizzasallad ingår)" },
            { name: "Quattro Stagioni", price: "från 118 kr", description: "Ingredienser: Tomatsås, ost, skinka, champinjoner, räkor, oliver, kronärtskocka. (Pizzasallad ingår)" }
        ],
        vegetariska: [
            { name: "Vegetale", price: "från 98 kr", description: "Ingredienser: Tomatsås, ost, champinjoner, lök, färsk tomat, paprika, oliver. (Pizzasallad ingår)" },
            { name: "Falafel Pizza", price: "från 98 kr", description: "Ingredienser: Tomatsås, ost, falafel, gurka, tomat, isbergssallad, lök, feferoni, valfri sås. (Pizzasallad ingår)" },
            { name: "Falafel Pizza Special", price: "från 108 kr", description: "Ingredienser: Tomatsås, ost, falafel, oliver, lök, färska tomater, vit ost. (Pizzasallad ingår)" },
            { name: "Fontana", price: "från 118 kr", description: "Ingredienser: Tomatsås, ost, champinjoner, färsk tomat, färsk vitlök, oliver, vit ost, ruccola. (Pizzasallad ingår)" },
            { name: "Italiano", price: "från 118 kr", description: "Ingredienser: Tomatsås, mozzarella, pesto, ruccola. (Pizzasallad ingår)" }
        ],
        kebab: [
            { name: "Kebabpizza", price: "från 108 kr", description: "Ingredienser: Tomatsås, ost, kebabkött (nöt), champinjoner, lök, feferoni, valfri sås. (Pizzasallad ingår)" },
            { name: "Kebabpizza Special", price: "från 118 kr", description: "Ingredienser: Kebabkött, färska grönsaker, peperoni, valfri sås. (Pizzasallad ingår)" },
            { name: "Rhodos Kebab Pizza", price: "från 128 kr", description: "Ingredienser: Tomatsås, ost, kebabkött, vit ost, isbergssallad, gurka, tomat, oliver, lök, feferoni, valfri sås. (Pizzasallad ingår)" },
            { name: "Vikingbåt (halv inbakad)", price: "från 128 kr", description: "Ingredienser: Tomatsås, ost, kebabkött (nöt), skinka, champinjoner, feferoni, valfri sås. (Pizzasallad ingår)" },
            { name: "Chips Kebab Pizza", price: "från 118 kr", description: "Ingredienser: Tomatsås, ost, kebabkött, pommes frites, peperoni, valfri sås. (Pizzasallad ingår)" }
        ],
        kyckling: [
            { name: "Kycklingpizza", price: "från 108 kr", description: "Ingredienser: Grillad kyckling, peperoni, valfri sås. (Pizzasallad ingår)" },
            { name: "Kyckling Special", price: "från 118 kr", description: "Ingredienser: Tomatsås, ost, kycklingkebabkött, champinjoner, gurka, tomat, isbergssallad, lök, feferoni, valfri sås. (Pizzasallad ingår)" },
            { name: "Indiana", price: "från 128 kr", description: "Ingredienser: Kycklingfilé, banan, ananas, jordnötter, curry. (Pizzasallad ingår)" },
            { name: "Chips Kyckling Pizza", price: "från 118 kr", description: "Ingredienser: Tomatsås, ost, kycklingkebabkött, pommes frites, peperoni, valfri sås. (Pizzasallad ingår)" },
            { name: "CrysPy Pizza (halv inbakad)", price: "från 138 kr", description: "Ingredienser: Tomatsås, ost, cryspy kycklingfilé, saltgurka, vitlökssås. (Pizzasallad ingår)" }
        ],
        kottfars: [
            { name: "Bolognaise", price: "från 108 kr", description: "Ingredienser: Tomatsås, ost, nötköttfärs, svartpeppar. (Pizzasallad ingår)" },
            { name: "Mexicana", price: "från 118 kr", description: "Ingredienser: Tomatsås, ost, köttfärs, lök, färsk vitlök, jalapeño. (Pizzasallad ingår)" },
            { name: "Stupida", price: "från 128 kr", description: "Ingredienser: Tomatsås, köttfärs, salami, lök, färsk vitlök. (Pizzasallad ingår)" },
            { name: "Milano", price: "från 128 kr", description: "Ingredienser: Tomatsås, ost, köttfärs, lök, bacon. (Pizzasallad ingår)" }
        ],
        oxfile: [
            { name: "Huset", price: "från 128 kr", description: "Ingredienser: Tomatsås, ost, oxfilé, nötköttfärs, champinjoner, bearnaisesås. (Pizzasallad ingår)" },
            { name: "Acapulco", price: "från 128 kr", description: "Ingredienser: Tomatsås, ost, oxfilé, champinjoner, lök, färsk vitlök, jalapeño, färska tomater. (Pizzasallad ingår)" },
            { name: "Gorgonzola", price: "från 128 kr", description: "Ingredienser: Tomatsås, ost, oxfilé, gorgonzola, champinjoner, lök. (Pizzasallad ingår)" },
            { name: "Reale", price: "från 128 kr", description: "Ingredienser: Tomatsås, ost, oxfilé, ägg, bearnaisesås. (Pizzasallad ingår)" },
            { name: "Huset Special", price: "från 148 kr", description: "Ingredienser: Tomatsås, ost, oxfilé, skinka, champinjoner, ägg, bearnaisesås. (Pizzasallad ingår)" },
            { name: "Africana", price: "från 148 kr", description: "Ingredienser: Tomatsås, ost, oxfilé, banan, ananas, jordnötter, curry. (Pizzasallad ingår)" },
            { name: "Italia", price: "från 138 kr", description: "Ingredienser: Tomatsås, ost, skinka, lök, bacon, oxfilé. (Pizzasallad ingår)" }
        ],
        havet: [
            { name: "Marinara", price: "från 108 kr", description: "Ingredienser: Tomatsås, ost, räkor, musslor. (Pizzasallad ingår)" },
            { name: "Frutti di Mare", price: "från 138 kr", description: "Ingredienser: Tomatsås, ost, tonfisk, räkor, musslor, krabbfiske. (Pizzasallad ingår)" }
        ],
        inbakade: [
            { name: "Calzone", price: "från 118 kr", description: "Ingredienser: Tomatsås, ost, skinka. (Pizzasallad ingår)" },
            { name: "Ciao Ciao", price: "från 138 kr", description: "Ingredienser: Tomatsås, ost, oxfilé, lök, vitlök, champinjoner, bearnaisesås. (Pizzasallad ingår)" },
            { name: "Mamma Mia", price: "från 136 kr", description: "Ingredienser: Räkor, skinka, färsk vitlök. (Pizzasallad ingår)" }
        ]
    },
    varmratter: [
        { name: "Mandi Halv Kyckling", price: "168 kr", description: "Halv kyckling tillagad på traditionellt sätt med ris och tomatsås" },
        { name: "Mandi Lammhals", price: "178 kr", description: "Mör lammhals med kryddor, ris och tomatsås" },
        { name: "Mandi Lammlägg", price: "198 kr", description: "Saftig lammlägg med orientaliska kryddor, ris och tomatsås" },
        { name: "Mansaf Lamm", price: "178 kr", description: "Traditionell rätt med lammkött i krämig yoghurtsås och ris" },
        { name: "Chicken Crispy", price: "från 98 kr", description: "Krispig kyckling serverad med gyllene pommes och aioli" },
        { name: "Fish & Chips", price: "138 kr", description: "Panerad fisk med krispiga pommes frites" }
    ],
    familjekombos: [
        { name: "Familjekombo Kyckling", price: "980 kr", description: "Perfekt för 4-6 personer - kyckling med ris, sallad och tillbehör" },
        { name: "Familjekombo Lamm", price: "1020 kr", description: "Perfekt för 4-6 personer - lamm med ris, sallad och tillbehör" },
        { name: "Blandad Familjekombo", price: "1020 kr", description: "Perfekt för 4-6 personer - kyckling och lamm med ris, sallad och tillbehör" }
    ],
    rullar: [
        { name: "Stor Falafelrulle", price: "118 kr", description: "Stor rulle med hemgjord falafel, sallad, tomat, gurka, lök och valfri sås" },
        { name: "Stor Kycklingrulle", price: "128 kr", description: "Stor rulle med saftig kyckling, sallad, tomat, gurka, lök och valfri sås" },
        { name: "Stor Kebabrulle", price: "128 kr", description: "Stor rulle med kebabkött, sallad, tomat, gurka, lök och valfri sås" }
    ],
    sallader: [
        { name: "Kebabsallad", price: "128 kr", description: "Färsk blandad sallad med kebabkött, tomat, gurka, lök och valfri dressing" },
        { name: "Kycklingsallad", price: "128 kr", description: "Färsk blandad sallad med grillad kyckling, tomat, gurka, lök och valfri dressing" },
        { name: "Falafelsallad", price: "118 kr", description: "Färsk blandad sallad med hemgjord falafel, tomat, gurka, lök och valfri dressing" },
        { name: "Grekisk sallad", price: "128 kr", description: "Traditionell grekisk sallad med fetaost, oliver, tomat, gurka och olivolja" },
        { name: "Tonfisksallad", price: "128 kr", description: "Färsk blandad sallad med tonfisk, tomat, gurka, lök och valfri dressing" },
        { name: "Räksallad", price: "138 kr", description: "Färsk blandad sallad med räkor, tomat, gurka, lök och valfri dressing" }
    ],
    saser: [
        { name: "Kebabsås stark", price: "10 kr", description: "Vår klassiska starka kebabsås med chili och kryddor" },
        { name: "Kebabsås mild", price: "10 kr", description: "Mild och krämig kebabsås, perfekt för alla smaker" },
        { name: "Vitlökssås", price: "10 kr", description: "Hemgjord krämig vitlökssås" },
        { name: "Currysås", price: "10 kr", description: "Kryddig currysås med orientaliska smaker" }
    ],
    tillbehor: [
        { name: "Pommes Frites", price: "från 40 kr", description: "Gyllene och krispiga pommes frites" },
        { name: "Hummus", price: "60 kr", description: "Hemgjord hummus gjord på kikärtor, tahini och citron" },
        { name: "Baba Ghanouch", price: "60 kr", description: "Krämig rökt auberginedipp med tahini och vitlök" },
        { name: "Orientalisk sallad", price: "från 45 kr", description: "Färsk sallad med tomat, gurka, lök och persilja" }
    ],
    drycker: [
        { 
            name: "Kolsyrade drycker", 
            price: "20 kr / 43 kr", 
            description: "33cl / 1,5L",
            expandable: true,
            items: [
                "Coca-Cola Original",
                "Coca-Cola Zero", 
                "Fanta Orange",
                "Sprite",
                "Cola",
                "Cola Light"
            ]
        },
        { name: "Ramlösa", price: "20 kr", description: "Klassisk kolsyrad mineralvatten, 33cl" },
        { name: "Ramlösa Citrus", price: "20 kr", description: "Kolsyrad mineralvatten med citrussmak, 33cl" },
        { name: "Ayran", price: "20 kr", description: "Traditionell turkisk yoghurtdryck, fräsch och krämig, 33cl" }
    ]
};

// Function to create menu item HTML
function createMenuItem(item) {
    if (item.expandable) {
        return `
            <div class="menu-item expandable-item">
                <div class="menu-item-header" onclick="toggleExpandableItem(this)">
                    <span class="menu-item-name">${item.name} <span class="expand-arrow">▼</span></span>
                    <span class="menu-item-price">${item.price}</span>
                </div>
                <div class="expandable-content">
                    ${item.items.map(subItem => `<div class="sub-item">• ${subItem}</div>`).join('')}
                </div>
            </div>
        `;
    } else {
        return `
            <div class="menu-item">
                <div class="menu-item-header">
                    <span class="menu-item-name">${item.name}</span>
                    <span class="menu-item-price">${item.price}</span>
                </div>
                ${item.description ? `
                    <div class="menu-item-description show">
                        <p>${item.description}</p>
                    </div>
                ` : ''}
            </div>
        `;
    }
}

// Function to toggle description visibility
function toggleDescription(button) {
    const description = button.previousElementSibling;
    const isVisible = description.classList.contains('show');

    if (isVisible) {
        description.classList.remove('show');
        button.textContent = 'Visa mer';
    } else {
        description.classList.add('show');
        button.textContent = 'Visa mindre';
    }
}

// Function to toggle expandable items
function toggleExpandableItem(header) {
    const content = header.nextElementSibling;
    const arrow = header.querySelector('.expand-arrow');
    const isExpanded = content.classList.contains('expanded');

    if (isExpanded) {
        content.classList.remove('expanded');
        arrow.textContent = '▼';
    } else {
        content.classList.add('expanded');
        arrow.textContent = '▲';
    }
}

// Function to populate menu sections
function populateMenu() {
    // Populate pizzas with all pizzas in one list
    const pizzasContainer = document.getElementById('pizzas-grid');
    if (pizzasContainer) {
        // Collect all pizzas from all categories into one array
        let allPizzas = [];
        const pizzaCategoryOrder = ['klassiska', 'vegetariska', 'kebab', 'kyckling', 'kottfars', 'oxfile', 'havet', 'inbakade'];
        
        pizzaCategoryOrder.forEach(pizzaCategory => {
            if (menuData.pizzas[pizzaCategory]) {
                allPizzas = allPizzas.concat(menuData.pizzas[pizzaCategory]);
            }
        });

        let pizzasHTML = '';
        const initialCount = 10;

        // Show first 10 pizzas with proper structure
        allPizzas.slice(0, initialCount).forEach(item => {
            pizzasHTML += createMenuItem(item);
        });

        // If there are more pizzas, add them as hidden and show "visa mer" button
        if (allPizzas.length > initialCount) {
            allPizzas.slice(initialCount).forEach(item => {
                pizzasHTML += `<div class="hidden-item">${createMenuItem(item)}</div>`;
            });
            pizzasHTML += `<div class="show-more-container">
                <button class="show-all-btn" onclick="showMorePizzas(this)">Visa alla ${allPizzas.length} pizzor</button>
            </div>`;
        }

        pizzasContainer.innerHTML = pizzasHTML;
    }

    // Populate other categories
    const otherCategories = {
        'varmratter': 'varmratter-grid',
        'familjekombos': 'familjekombos-grid',
        'rullar': 'rullar-grid',
        'sallader': 'sallader-grid',
        'saser': 'saser-grid',
        'tillbehor': 'tillbehor-grid',
        'drycker': 'drycker-grid'
    };

    Object.keys(otherCategories).forEach(categoryType => {
        const containerId = otherCategories[categoryType];
        const container = document.getElementById(containerId);
        if (container && menuData[categoryType]) {
            container.innerHTML = menuData[categoryType]
                .map(item => createMenuItem(item))
                .join('');
        }
    });
}

// Helper function to get display names for categories
function getCategoryDisplayName(category) {
    const displayNames = {
        'klassiska': 'Klassiska Pizzor',
        'vegetariska': 'Vegetariska Pizzor',
        'kebab': 'Kebab Pizzor',
        'kyckling': 'Kyckling Pizzor',
        'kottfars': 'Köttfärs Pizzor',
        'oxfile': 'Oxfilé Pizzor',
        'havet': 'Havets Pizzor',
        'inbakade': 'Inbakade Pizzor'
    };
    return displayNames[category] || category;
}

// Function to show more items in a category
function showMoreItems(button, category) {
    const container = button.closest('.pizza-subcategory');
    const hiddenItems = container.querySelectorAll('.hidden-item');

    hiddenItems.forEach(item => {
        item.classList.remove('hidden-item');
    });

    button.parentElement.style.display = 'none';
}

// Function to show more pizzas
function showMorePizzas(button) {
    const container = document.getElementById('pizzas-grid');
    const hiddenItems = container.querySelectorAll('.hidden-item');

    hiddenItems.forEach(item => {
        item.classList.remove('hidden-item');
    });

    button.parentElement.style.display = 'none';
}

// Function to handle basic navigation (no custom scrolling)
function setupBasicNavigation() {
    // Just let the browser handle normal link behavior
    console.log('Navigation links will use browser default scrolling');
}

// Function to handle mobile menu toggle
function setupMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');

    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
    }
}

// Function to add loading animation
function addLoadingAnimation() {
    // Add a subtle fade-in animation to menu items
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    // Observe all menu items
    setTimeout(() => {
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = `all 0.5s ease ${index * 0.1}s`;
            observer.observe(item);
        });
    }, 100);
}

// Function to create scroll to top button
function createScrollToTopButton() {
    // Create button element
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '⬆️';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Scrolla till toppen');
    scrollBtn.style.display = 'none';
    
    // Add click event
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add to body
    document.body.appendChild(scrollBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    populateMenu();
    setupBasicNavigation();
    setupMobileMenu();
    addLoadingAnimation();
    createScrollToTopButton();

    // Add a console message for developers
    console.log('🍕 Bäckebol Pizzeria website loaded successfully!');
    console.log('Menu data is easily editable in the menuData object in script.js');
});

// Make functions available globally
window.toggleDescription = toggleDescription;
window.toggleExpandableItem = toggleExpandableItem;
window.showMoreItems = showMoreItems;
window.showMorePizzas = showMorePizzas;

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add click-to-call functionality
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Optional: Add analytics or confirmation here
            console.log('Phone number clicked:', this.href);
        });
    });

    // Add hover effects to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });

        ctaButton.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    }
});