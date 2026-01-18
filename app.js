
// -- Initial Static Data --
const initialProducts = [
    // FRIES
    {
        name: "Masala Fries",
        price: 50,
        category: "fries",
        image: "assets/fries.png",
        description: "Crispy fries tossed in spicy masala."
    },
    {
        name: "French Fries",
        price: 60,
        category: "fries",
        image: "assets/fries.png",
        description: "Classic salted crispy fries."
    },
    {
        name: "Cheese Masala French Fries",
        price: 70,
        category: "fries",
        image: "assets/fries.png",
        description: "Spicy fries loaded with melted cheese."
    },
    {
        name: "Peri Peri Fries",
        price: 80,
        category: "fries",
        image: "assets/fries.png",
        description: "Fries dusted with spicy peri peri seasoning."
    },

    // SANDWICH
    {
        name: "Plain Sandwich",
        price: 30,
        category: "sandwich",
        image: "assets/sandwich.png",
        description: "Simple and fresh vegetable sandwich."
    },
    {
        name: "Grilled Sandwich",
        price: 30,
        category: "sandwich",
        image: "assets/sandwich.png",
        description: "Crispy grilled sandwich with veggie filling."
    },
    {
        name: "Cheese Masala Grilled Sandwich",
        price: 50,
        category: "sandwich",
        image: "assets/sandwich.png",
        description: "Spicy masala filling with gooey cheese, grilled to perfection."
    },
    {
        name: "Spl. CSC Chocolate Sandwich",
        price: 50,
        category: "sandwich",
        image: "assets/sandwich.png",
        description: "Decadent sandwich filled with rich chocolate."
    },

    // MAGGIE
    {
        name: "Plain Maggie",
        price: 20,
        category: "maggie",
        image: "assets/maggie.png",
        description: "Classic comfort noodles."
    },
    {
        name: "Masala Maggie",
        price: 30,
        category: "maggie",
        image: "assets/maggie.png",
        description: "Maggie cooked with extra spices and veggies."
    },
    {
        name: "Cheese Maggie",
        price: 40,
        category: "maggie",
        image: "assets/maggie.png",
        description: "Cheesy noodles for the ultimate comfort."
    },
    {
        name: "Special CSC Maggie",
        price: 50,
        category: "maggie",
        image: "assets/maggie.png",
        description: "Our signature maggie loaded with secret ingredients."
    },

    // BITES
    {
        name: "Shevpav",
        price: 20,
        category: "bites",
        image: "assets/shevpav.png",
        description: "Spicy potato mix in a bun topped with crunchy sev."
    },
    {
        name: "Cheese Shevpav",
        price: 30,
        category: "bites",
        image: "assets/shevpav.png",
        description: "Classic shevpav with a layer of cheese."
    },
    {
        name: "Spl. CSC Shevpav",
        price: 30,
        category: "bites",
        image: "assets/shevpav.png",
        description: "Chef's special spicy shevpav."
    },

    // POCKET FRIENDLY COMBO
    {
        name: "Shevpav + Cold coffee",
        price: 35,
        category: "combo",
        image: "assets/combo.png",
        description: "Perfect snack combo to beat the hunger."
    },
    {
        name: "Sandwich + Cold Coffee",
        price: 45,
        category: "combo",
        image: "assets/combo.png",
        description: "Grilled goodness with chilled coffee."
    },
    {
        name: "Masala Fries + Cold Coffee",
        price: 55,
        category: "combo",
        image: "assets/combo.png",
        description: "Spicy fries paired with a cooling drink."
    }
];

let cart = [];
// Use initialProducts directly as the source of truth
let products = initialProducts.map((p, index) => ({ id: index.toString(), ...p }));

// DOM Elements
const menuContainer = document.getElementById('menu-container');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElement = document.getElementById('cart-count');
const filterBtns = document.querySelectorAll('.filter-btn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Render menu directly from local data
    renderMenu('all'); // Show all by default, or maybe 'combo' to upsell? 'all' is standard.
    setupEventListeners();
});

// -- Logic --

function placeOrder() {
    if (cart.length === 0) return;

    const btn = document.querySelector('.checkout-btn');
    const originalText = btn.innerText;
    btn.innerText = "Processing...";
    btn.disabled = true;

    // Simulate network delay
    setTimeout(() => {
        alert('Order placed successfully! (Static Mode - No database connected)');
        cart = [];
        updateCartUI();
        cartOverlay.classList.remove('open');
        btn.innerText = originalText;
        btn.disabled = false;
    }, 1000);
}

// -- UI Logic --

function setupEventListeners() {
    // Filter Buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');
            renderMenu(category);
        });
    });

    // Cart Toggle
    cartBtn.addEventListener('click', () => {
        cartOverlay.classList.add('open');
    });

    closeCartBtn.addEventListener('click', () => {
        cartOverlay.classList.remove('open');
    });

    cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) {
            cartOverlay.classList.remove('open');
        }
    });

    // Checkout
    document.querySelector('.checkout-btn').addEventListener('click', placeOrder);
}

function renderMenu(category) {
    menuContainer.innerHTML = '';

    const filteredProducts = category === 'all'
        ? products
        : products.filter(p => p.category === category);

    if (filteredProducts.length === 0) {
        menuContainer.innerHTML = '<div style="text-align:center;">No items found in this category.</div>';
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('menu-card');
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="menu-img">
            <div class="menu-content">
                <div class="menu-header">
                    <span class="menu-title">${product.name}</span>
                    <span class="menu-price">₹${product.price.toFixed(2)}</span>
                </div>
                <p class="menu-desc">${product.description}</p>
                <button class="add-btn" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        menuContainer.appendChild(card);
    });

    // Re-attach event listeners
    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', () => addToCart(btn.dataset.id));
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();

    // Feedback logic
    const btn = document.querySelector(`button[data-id="${id}"]`);
    if (btn) {
        const originalText = btn.innerText;
        btn.innerText = "Added!";
        btn.style.background = "#4CAF50";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = "";
        }, 1000);
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.innerText = totalItems;

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div style="text-align:center; margin-top: 2rem; color: #888;">Your cart is empty</div>';
    } else {
        cart.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.classList.add('cart-item');
            itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">₹${item.price.toFixed(2)} x ${item.quantity}</span>
                    <br>
                    <span class="remove-item" data-id="${item.id}" style="color:red; cursor:pointer;">Remove</span>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        // Attach listeners for remove buttons
        document.querySelectorAll('.remove-item').forEach(span => {
            span.addEventListener('click', () => removeFromCart(span.dataset.id));
        });
    }

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.innerText = '₹' + totalPrice.toFixed(2);
}

