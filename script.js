// Product data
const products = [
    {
        id: 1,
        name: "Lait Frais VitaLait",
        description: "Lait frais pasteurisé de haute qualité provenant de fermes locales tunisiennes",
        price: "2.50 DT/L",
        image: "images/products/milk.jpg",
        emoji: "🥛", // Fallback if image doesn't load
        badge: "Frais"
    },
    {
        id: 2,
        name: "Yaourt Naturel",
        description: "Yaourt crémeux et naturel, riche en probiotiques pour votre santé digestive",
        price: "0,540  DT",
        image: "images/products/yogurt.jpg",
        emoji: "🍶",
        badge: "Bio"
    },
    {
        id: 3,
        name: "Fromage Blanc",
        description: "Fromage blanc onctueux, parfait pour les desserts et collations saines",
        price: "3.20 DT",
        image: "images/products/cheese.jpg",
        emoji: "🧀",
        badge: "Artisanal"
    },
    {
        id: 4,
        name: "Beurre Premium",
        description: "Beurre de qualité supérieure, idéal pour la pâtisserie et la cuisine",
        price: "8.50 DT",
        image: "images/products/butter.jpg",
        emoji: "🧈",
        badge: "Premium"
    },
    {
        id: 5,
        name: "Crème Fraîche",
        description: "Crème fraîche épaisse pour vos plats cuisinés et desserts gourmands",
        price: "4.20 DT",
        image: "images/products/cream.jpg",
        emoji: "🥄",
        badge: "Épaisse"
    },
    {
        id: 6,
        name: "Lben",
        description: "Le lben Vitalait est un lait fermenté traditionnel, une boisson rafraîchissante et bénéfique pour la santé",
        price: "1,490  DT",
        image: "images/products/lben.jpg",
        emoji: "🥫",
        badge: "Sucré"
    }
];

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
    animateHero();
});

// Render products in the grid
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" onclick="showProductDetails(${product.id})">
            <div class="product-image">
                <span class="product-badge">${product.badge}</span>
                <img src="${product.image}" 
                     alt="${product.name}" 
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="emoji-fallback" style="display:none; font-size: 4rem;">${product.emoji}</div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">${product.price}</div>
            </div>
        </div>
    `).join('');
}

// Show product details (simple alert for now)
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`${product.name}\n\n${product.description}\n\nPrix: ${product.price}\n\nContactez-nous pour commander!`);
    }
}

// Smooth scroll to products section
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth'
    });
}

// Setup event listeners
function setupEventListeners() {
    // Contact form submission
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', handleFormSubmission);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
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
    
    // Header background change on scroll
    window.addEventListener('scroll', handleScroll);
}

// Handle form submission
function handleFormSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Simple validation
    if (!name || !email || !message) {
        alert('Veuillez remplir tous les champs requis.');
        return;
    }
    
    // Simulate form submission
    showSubmissionSuccess();
    e.target.reset();
}

// Show submission success message
function showSubmissionSuccess() {
    const successMessage = document.createElement('div');
    successMessage.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
        z-index: 1001;
        animation: slideInRight 0.5s ease;
    `;
    successMessage.textContent = 'Message envoyé avec succès! Nous vous répondrons bientôt.';
    
    document.body.appendChild(successMessage);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        successMessage.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(successMessage);
        }, 500);
    }, 5000);
}

// Handle scroll effects
function handleScroll() {
    const header = document.querySelector('.header');
    const scrolled = window.scrollY > 50;
    
    if (scrolled) {
        header.style.background = 'rgba(30, 58, 95, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #2c5aa0, #1e3a5f)';
        header.style.backdropFilter = 'none';
    }
}

// Animate hero section
function animateHero() {
    const heroContent = document.querySelector('.hero-content');
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(50px)';
    
    setTimeout(() => {
        heroContent.style.transition = 'all 1s ease';
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 100);
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Product search functionality (bonus feature)
function searchProducts(query) {
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
    
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="showProductDetails(${product.id})">
            <div class="product-image">
                <span class="product-badge">${product.badge}</span>
                ${product.emoji}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">${product.price}</div>
            </div>
        </div>
    `).join('');
}

// Console message for developers
console.log(`
🥛 VitaLait Product Catalog
🚀 Built as a learning project
📧 Ready for customization!

Available functions:
- searchProducts('lait') - Search products
- showProductDetails(1) - Show product details
`);