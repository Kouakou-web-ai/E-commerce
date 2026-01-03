document.addEventListener('DOMContentLoaded', () => {
    // Theme Management
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            let theme = document.documentElement.getAttribute('data-theme');
            let newTheme = theme === 'light' ? 'dark' : 'light';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        const icon = themeToggle?.querySelector('i');
        if (icon) {
            icon.className = theme === 'light' ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
        }
    }

    // Cart Logic
    updateCartCounter();

    // Lightbox Logic
    initLightbox();
});

function initLightbox() {
    // Create Lightbox DOM if it doesn't exist
    if (!document.getElementById('lightbox-modal')) {
        const lightbox = document.createElement('div');
        lightbox.id = 'lightbox-modal';
        lightbox.className = 'lightbox-modal';
        lightbox.innerHTML = `
            <button class="lightbox-close">&times;</button>
            <img id="lightbox-image" class="lightbox-content" src="" alt="Zoomed Product">
        `;
        document.body.appendChild(lightbox);

        // Event Listeners for closing
        lightbox.addEventListener('click', (e) => {
            if (e.target !== document.getElementById('lightbox-image')) {
                lightbox.classList.remove('active');
            }
        });
    }

    // Attach click events to all product images
    const productImages = document.querySelectorAll('.product-img');
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImage = document.getElementById('lightbox-image');

    productImages.forEach(img => {
        img.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default if wrapped in link (which they aren't, but good practice)
            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt;
            lightboxModal.classList.add('active');
        });
    });
}

// Global cart functions
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounter();
}

function addToCart(id, name, price, image) {
    let cart = getCart();
    let existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
    }

    saveCart(cart);
    showToast(`${name} ajouté au panier !`);
}

function updateCartCounter() {
    const counters = document.querySelectorAll('.cart-badge');
    let cart = getCart();
    let totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    counters.forEach(counter => {
        counter.textContent = totalItems;
        counter.style.display = totalItems > 0 ? 'inline-block' : 'none';
    });
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
        <div style="background: var(--primary-orange); color: white; padding: 15px 25px; border-radius: 12px; position: fixed; bottom: 30px; right: 30px; z-index: 9999; box-shadow: 0 10px 30px rgba(0,0,0,0.1); animation: slideIn 0.3s ease forwards;">
            ${message}
        </div>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add keyframes to CSS dynamically for toast
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
`;
document.head.appendChild(style);
