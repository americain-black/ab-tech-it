/* ==========================================================================
   AB - TECH - IT - LOGIQUE INTERACTIVE, BOUTIQUE, CMS & REGLAGES DYNAMIQUES
   ========================================================================== */

// 1. DONNÉES ET ÉTATS LOCAUX (MODIFIABLES DEPUIS L'ADMIN CMS)
let defaultProducts = [
    {
        id: 1,
        title: "Disque SSD M.2 NVMe 512 Go Ultra-Rapide",
        category: "Disques & Stockage",
        stock: 45,
        price: 25000,
        wholesalePrice: 21000,
        tag: "Best Seller",
        icon: "fa-solid fa-hard-drive",
        imageUrl: "",
        description: "Accélérez le démarrage de votre ordinateur par 5 avec ce SSD NVMe haute performance. Idéal pour Windows 10/11 et jeux."
    },
    {
        id: 2,
        title: "Clé USB 3.2 SanDisk Ultra 64 Go Métal",
        category: "Disques & Stockage",
        stock: 100,
        price: 7500,
        wholesalePrice: 6000,
        tag: "Stockage Pro",
        icon: "fa-solid fa-usb",
        imageUrl: "",
        description: "Transférez vos documents, vidéos et photos en quelques secondes. Boîtier métallique robuste anti-choc."
    },
    {
        id: 3,
        title: "Souris Ergonomique Sans-Fil Rechargeable",
        category: "Périphériques PC",
        stock: 30,
        price: 12000,
        wholesalePrice: 9500,
        tag: "Confort",
        icon: "fa-solid fa-mouse",
        imageUrl: "",
        description: "Conception ergonomique réduisant la fatigue du poignet. Batterie longue durée rechargeable par câble USB-C."
    },
    {
        id: 4,
        title: "Pack Clavier & Souris Sans-Fil Silencieux",
        category: "Périphériques PC",
        stock: 25,
        price: 18000,
        wholesalePrice: 14500,
        tag: "Bureautique",
        icon: "fa-solid fa-keyboard",
        imageUrl: "",
        description: "Ensemble bureautique complet avec touches silencieuses et réceptacle USB universel pour PC et Ordinateur portable."
    },
    {
        id: 5,
        title: "Disque Dur Externe 1 To Anti-Choc USB 3.0",
        category: "Disques & Stockage",
        stock: 20,
        price: 35000,
        wholesalePrice: 30000,
        tag: "Sauvegarde",
        icon: "fa-solid fa-database",
        imageUrl: "",
        description: "Sauvegardez l'ensemble de vos données importantes en sécurité. Protection renforcée contre les chutes."
    },
    {
        id: 6,
        title: "Guide Pratique PDF : Maîtriser Excel en 7 Jours",
        category: "Logiciels & Guides",
        stock: 999,
        price: 5000,
        wholesalePrice: 4000,
        tag: "E-Book",
        icon: "fa-solid fa-file-pdf",
        imageUrl: "",
        description: "Guide étape par étape illustré pour apprendre les formules Excel, les tableaux croisés dynamiques et les raccourcis."
    }
];

let defaultCourses = [
    {
        id: 101,
        title: "Pack Formations Bureautiques : Word & Excel Pratique",
        duration: "15 Heures (Cours du Soir ou Samedi)",
        price: "35 000 FCFA",
        level: "Débutant à Intermédiaire",
        icon: "fa-solid fa-file-word",
        modules: [
            "Module 1 : Prise en main de Microsoft Word, mise en page & courriers professionnels",
            "Module 2 : Création de tableaux, insertion d'images & sommaire automatique",
            "Module 3 : Formules Excel indispensables (SOMME, MOYENNE, SI, RECHERCHEV)",
            "Module 4 : Tableaux croisés dynamiques & Graphiques professionnels",
            "Module 5 : Exercices pratiques réels & Remise d'attestation"
        ]
    },
    {
        id: 102,
        title: "Initiation Complète à l'Informatique & Internet",
        duration: "10 Heures",
        price: "25 000 FCFA",
        level: "Tous Niveaux",
        icon: "fa-solid fa-desktop",
        modules: [
            "Module 1 : Fonctionnement du PC, clavier, souris et gestion des dossiers",
            "Module 2 : Navigation Internet sécurisée, recherche Google & messagerie E-mail",
            "Module 3 : Sécurité des clés USB & prévention des virus",
            "Module 4 : Bonnes pratiques d'entretien de son propre PC"
        ]
    },
    {
        id: 103,
        title: "Atelier Sécurité Numérique & Entretien de Son PC",
        duration: "6 Heures (1 Journée)",
        price: "15 000 FCFA",
        level: "Accessible à tous",
        icon: "fa-solid fa-shield-virus",
        modules: [
            "Module 1 : Détecter et supprimer les virus et logiciels espions",
            "Module 2 : Libérer de la mémoire RAM et nettoyer le disque dur",
            "Module 3 : Sauvegarder automatiquement ses fichiers importants sur Cloud"
        ]
    }
];

let defaultPortfolio = [
    {
        id: 201,
        title: "Affiche Publicitaire Service Dépannage PC",
        tag: "Affiche A4 / Réseaux",
        icon: "fa-solid fa-screwdriver-wrench",
        imageUrl: "",
        bgClass: "placeholder-graphic-1",
        description: "Conception graphique haute définition pour la promotion des services de réparation et maintenance d'ordinateurs."
    },
    {
        id: 202,
        title: "Visuel Réseaux Sociaux : Session Formation Excel",
        tag: "Visuel Facebook / WhatsApp",
        icon: "fa-solid fa-graduation-cap",
        imageUrl: "",
        bgClass: "placeholder-graphic-2",
        description: "Bannière carrée optimisée pour le recrutement des apprenants aux sessions de formation bureautique."
    },
    {
        id: 203,
        title: "Dépliant Commercial : Boutique & Vente d'Accessoires",
        tag: "Flyer Imprimable",
        icon: "fa-solid fa-store",
        imageUrl: "",
        bgClass: "placeholder-graphic-3",
        description: "Support de communication imprimé présentant la boutique de matériel et d'accessoires informatiques."
    }
];

let defaultSiteSettings = {
    phone: "+226 70 00 00 00 / 76 00 00 00",
    email: "contact@ab-tech-it.bf",
    hours: "Lun - Sam : 08h - 19h",
    bioTitle: "Qui suis-je ?",
    bioText: "Passionné de technologie et d'informatique, je suis Zongo Wahabou, plus connu sous le nom de Américain Black. J'ai fondé AB - TECH - IT pour mettre mon expertise au service des particuliers, étudiants et professionnels.\n\nMon engagement repose sur 3 piliers essentiels : La Rigueur du Dépannage (diagnostic précis et réparation fiable), La Pédagogie des Formations (expliquer l'informatique avec simplicité et clarté) et La Qualité du Matériel (fournir des accessoires et pièces certifiés)."
};

// Chargement depuis le LocalStorage
let productsData = JSON.parse(localStorage.getItem('ab_products_data')) || defaultProducts;
let coursesData = JSON.parse(localStorage.getItem('ab_courses_data')) || defaultCourses;
let portfolioData = JSON.parse(localStorage.getItem('ab_portfolio_data')) || defaultPortfolio;
let siteSettings = JSON.parse(localStorage.getItem('ab_site_settings')) || defaultSiteSettings;
let cartState = JSON.parse(localStorage.getItem('ab_cart_state')) || [];

// 2. INITIALISATION AU CHARGEMENT DE LA PAGE
document.addEventListener('DOMContentLoaded', () => {
    renderCategoryFilters();
    renderProducts(productsData);
    renderCourses(coursesData);
    renderPortfolio(portfolioData);
    updateCartUI();
    loadSiteSettingsUI();

    if (document.getElementById('adminProductsList')) {
        renderAdminLists();
    }

    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', toggleTheme);
    }

    const cartToggleBtn = document.getElementById('cartToggle');
    const closeCartBtn = document.getElementById('closeCart');
    const cartOverlay = document.getElementById('cartOverlay');

    if (cartToggleBtn) cartToggleBtn.addEventListener('click', openCartDrawer);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);
});

// 3. THÈME LIGHT / DARK
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
}

// 4. CHARGEMENT ET SAUVEGARDE DES PARAMÈTRES DU SITE ET BIO "QUI SUIS-JE ?"
function loadSiteSettingsUI() {
    const displayTopPhone = document.getElementById('displayTopPhone');
    const displayTopEmail = document.getElementById('displayTopEmail');
    const displayTopHours = document.getElementById('displayTopHours');

    if (displayTopPhone) displayTopPhone.innerHTML = `<i class="fa-brands fa-whatsapp"></i> ${siteSettings.phone}`;
    if (displayTopEmail) displayTopEmail.innerHTML = `<i class="fa-solid fa-envelope"></i> ${siteSettings.email}`;
    if (displayTopHours) displayTopHours.innerHTML = `<i class="fa-solid fa-clock"></i> ${siteSettings.hours}`;

    const displayContactPhone = document.getElementById('displayContactPhone');
    const displayContactEmail = document.getElementById('displayContactEmail');
    const displayContactHours = document.getElementById('displayContactHours');

    if (displayContactPhone) displayContactPhone.textContent = siteSettings.phone;
    if (displayContactEmail) displayContactEmail.textContent = siteSettings.email;
    if (displayContactHours) displayContactHours.textContent = siteSettings.hours;

    const bioTitleEl = document.getElementById('bioDisplayTitle');
    const bioTextEl = document.getElementById('bioDisplayText');

    if (bioTitleEl) bioTitleEl.textContent = siteSettings.bioTitle;
    if (bioTextEl) bioTextEl.innerHTML = siteSettings.bioText.replace(/\n/g, '<br>');

    const setPhone = document.getElementById('setPhone');
    const setEmail = document.getElementById('setEmail');
    const setHours = document.getElementById('setHours');
    const setBioTitle = document.getElementById('setBioTitle');
    const setBioText = document.getElementById('setBioText');

    if (setPhone) setPhone.value = siteSettings.phone;
    if (setEmail) setEmail.value = siteSettings.email;
    if (setHours) setHours.value = siteSettings.hours;
    if (setBioTitle) setBioTitle.value = siteSettings.bioTitle;
    if (setBioText) setBioText.value = siteSettings.bioText;
}

function saveSiteSettings(event) {
    event.preventDefault();
    siteSettings = {
        phone: document.getElementById('setPhone').value,
        email: document.getElementById('setEmail').value,
        hours: document.getElementById('setHours').value,
        bioTitle: document.getElementById('setBioTitle').value,
        bioText: document.getElementById('setBioText').value
    };

    localStorage.setItem('ab_site_settings', JSON.stringify(siteSettings));
    loadSiteSettingsUI();
    alert("✅ Vos coordonnées et votre présentation 'Qui suis-je ?' ont été enregistrées avec succès !");
}

// 5. RENDU DES BOUTONS DE CATÉGORIES DYNAMIQUES
function renderCategoryFilters() {
    const filtersContainer = document.getElementById('categoryFilters');
    if (!filtersContainer) return;

    // Récupérer toutes les catégories uniques
    const categories = ['all'];
    productsData.forEach(p => {
        if (p.category && !categories.includes(p.category)) {
            categories.push(p.category);
        }
    });

    filtersContainer.innerHTML = categories.map(cat => {
        const isAll = cat === 'all';
        const label = isAll ? 'Tous les articles' : cat;
        return `
            <button class="cat-btn ${isAll ? 'active' : ''}" data-cat="${cat}" onclick="filterCategory('${cat.replace(/'/g, "\\'")}')">
                ${label}
            </button>
        `;
    }).join('');
}

// 6. RENDU ET FILTRAGE DE LA BOUTIQUE E-COMMERCE
function renderProducts(items) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    if (items.length === 0) {
        grid.innerHTML = `<div class="glass-card text-center" style="grid-column: 1/-1; padding: 40px;">
            <i class="fa-solid fa-box-open" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 15px;"></i>
            <p>Aucun produit ne correspond à votre recherche.</p>
        </div>`;
        return;
    }

    grid.innerHTML = items.map(product => {
        const imageMarkup = product.imageUrl 
            ? `<img src="${product.imageUrl}" alt="${product.title}">`
            : `<i class="${product.icon || 'fa-solid fa-box'}"></i>`;

        const stockCount = product.stock !== undefined ? product.stock : 10;
        const wholesale = product.wholesalePrice || Math.round(product.price * 0.85);

        return `
            <div class="product-card glass-card">
                <div class="product-img">
                    ${imageMarkup}
                    ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
                    <span class="product-stock-badge"><i class="fa-solid fa-cubes"></i> Stock: ${stockCount}</span>
                </div>
                <div class="product-cat-label"><i class="fa-solid fa-folder-open"></i> ${product.category}</div>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-desc">${product.description}</p>
                
                <div class="product-pricing-box">
                    <div class="product-price-row">
                        <span class="price-unit-label">Prix Unitaire :</span>
                        <span class="product-price-val">${product.price.toLocaleString()} FCFA</span>
                    </div>
                    <div class="product-wholesale-row">
                        <span class="price-wholesale-label"><i class="fa-solid fa-tags"></i> Prix en Gros :</span>
                        <span class="wholesale-val">${wholesale.toLocaleString()} FCFA</span>
                    </div>
                </div>

                <div class="product-bottom" style="margin-top: 15px;">
                    <button onclick="addToCart(${product.id})" class="btn btn-primary btn-sm btn-block">
                        <i class="fa-solid fa-cart-plus"></i> Ajouter au Panier
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function syncSearchWithShop(inputEl) {
    const query = inputEl.value;
    const shopSearch = document.getElementById('searchInput');
    if (shopSearch) {
        shopSearch.value = query;
        filterProducts();
        
        if (query.trim().length >= 2) {
            const boutiqueSec = document.getElementById('boutique');
            if (boutiqueSec) boutiqueSec.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

function filterProducts() {
    const searchVal = document.getElementById('searchInput') ? document.getElementById('searchInput').value.toLowerCase().trim() : '';
    const activeCatBtn = document.querySelector('.cat-btn.active');
    const category = activeCatBtn ? activeCatBtn.getAttribute('data-cat') : 'all';

    const filtered = productsData.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchVal) || 
                              product.description.toLowerCase().includes(searchVal) ||
                              (product.category && product.category.toLowerCase().includes(searchVal));
        const matchesCategory = (category === 'all') || (product.category === category);

        return matchesSearch && matchesCategory;
    });

    renderProducts(filtered);
}

function filterCategory(cat) {
    document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
    const targetBtn = document.querySelector(`.cat-btn[data-cat="${CSS.escape(cat)}"]`) || document.querySelector('.cat-btn[data-cat="all"]');
    if (targetBtn) targetBtn.classList.add('active');

    filterProducts();
}

// 7. RENDU DES FORMATIONS & MODAL DE DÉTAILS
function renderCourses(items) {
    const grid = document.getElementById('coursesGrid');
    if (!grid) return;

    grid.innerHTML = items.map(course => `
        <div class="formation-card glass-card">
            <span class="formation-badge">${course.level}</span>
            <div class="formation-header">
                <i class="${course.icon || 'fa-solid fa-graduation-cap'} icon-pc"></i>
            </div>
            <h3>${course.title}</h3>
            <div class="formation-meta">
                <span><i class="fa-regular fa-clock"></i> Durée : ${course.duration}</span>
                <span><i class="fa-solid fa-award"></i> Attestation de fin de formation</span>
            </div>
            <div class="formation-actions">
                <span class="price">${course.price}</span>
                <button onclick="openCourseModal(${course.id})" class="btn btn-outline btn-sm">
                    Voir le Programme
                </button>
            </div>
        </div>
    `).join('');
}

function openCourseModal(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    const modal = document.getElementById('courseModal');
    const content = document.getElementById('modalCourseContent');

    content.innerHTML = `
        <h2 style="margin-bottom:10px;"><i class="${course.icon}"></i> ${course.title}</h2>
        <p style="color:var(--text-muted); margin-bottom:20px;">
            <strong>Niveau :</strong> ${course.level} | <strong>Durée :</strong> ${course.duration} | <strong>Tarif :</strong> <span style="color:var(--primary); font-weight:800;">${course.price}</span>
        </p>
        
        <h3 style="margin-bottom:15px;"><i class="fa-solid fa-list-check"></i> Programme Détaillé des Modules :</h3>
        <ul style="display:flex; flex-direction:column; gap:12px; margin-bottom:30px;">
            ${course.modules.map(mod => `
                <li style="background:rgba(0,0,0,0.03); padding:12px; border-radius:6px; border-left:3px solid var(--primary);">
                    <i class="fa-solid fa-check-circle" style="color:var(--success); margin-right:8px;"></i> ${mod}
                </li>
            `).join('')}
        </ul>

        <button onclick="selectCourseForEnrollment('${course.title.replace(/'/g, "\\'")}')" class="btn btn-primary btn-block btn-lg">
            <i class="fa-brands fa-whatsapp"></i> S'inscrire à cette Formation sur WhatsApp
        </button>
    `;

    modal.classList.add('open');
}

function closeCourseModal() {
    const modal = document.getElementById('courseModal');
    if (modal) modal.classList.remove('open');
}

function selectCourseForEnrollment(courseTitle) {
    closeCourseModal();
    const contactSec = document.getElementById('contact');
    if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });

    const serviceSelect = document.getElementById('cService');
    const msgText = document.getElementById('cMessage');

    if (serviceSelect) serviceSelect.value = 'Formation';
    if (msgText) msgText.value = `Bonjour Zongo Wahabou, je souhaite m'inscrire à la formation : "${courseTitle}". Merci de me communiquer la prochaine date de session.`;
}

// 8. RENDU DU PORTFOLIO VISUELS & AFFICHES
function renderPortfolio(items) {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;

    grid.innerHTML = items.map(item => {
        const bgClass = item.bgClass || 'placeholder-graphic-1';
        const imageMarkup = item.imageUrl 
            ? `<img src="${item.imageUrl}" alt="${item.title}">`
            : `<i class="${item.icon || 'fa-solid fa-image'} graphic-icon"></i>`;

        return `
            <div class="portfolio-card glass-card">
                <div class="portfolio-img-wrapper ${item.imageUrl ? '' : bgClass}">
                    ${imageMarkup}
                    <span class="graphic-tag">${item.tag}</span>
                </div>
                <div class="portfolio-details">
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                </div>
            </div>
        `;
    }).join('');
}

// 9. GESTION DU PANIER E-COMMERCE
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = cartState.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        cartState[existingIndex].qty += 1;
    } else {
        cartState.push({
            id: product.id,
            title: product.title,
            price: product.price,
            qty: 1
        });
    }

    saveCart();
    updateCartUI();
    openCartDrawer();
}

function updateCartQty(productId, delta) {
    const index = cartState.findIndex(item => item.id === productId);
    if (index > -1) {
        cartState[index].qty += delta;
        if (cartState[index].qty <= 0) {
            cartState.splice(index, 1);
        }
    }
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('ab_cart_state', JSON.stringify(cartState));
}

function updateCartUI() {
    const countEl = document.getElementById('cartCount');
    const drawerCountEl = document.getElementById('cartDrawerCount');
    const container = document.getElementById('cartItemsContainer');
    const totalEl = document.getElementById('cartTotalPrice');

    const totalCount = cartState.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cartState.reduce((sum, item) => sum + (item.price * item.qty), 0);

    if (countEl) countEl.textContent = totalCount;
    if (drawerCountEl) drawerCountEl.textContent = totalCount;
    if (totalEl) totalEl.textContent = `${totalPrice.toLocaleString()} FCFA`;

    if (!container) return;

    if (cartState.length === 0) {
        container.innerHTML = `<div class="text-center" style="padding: 40px 0; color: var(--text-muted);">
            <i class="fa-solid fa-basket-shopping" style="font-size: 2.5rem; margin-bottom: 10px;"></i>
            <p>Votre panier est vide pour le moment.</p>
        </div>`;
        return;
    }

    container.innerHTML = cartState.map(item => `
        <div class="cart-item">
            <div>
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} FCFA</div>
            </div>
            <div class="cart-qty-btns">
                <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');
}

function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer) drawer.classList.add('open');
    if (overlay) overlay.classList.add('open');
}

function closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer) drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
}

function checkoutCart() {
    if (cartState.length === 0) {
        alert("Votre panier est vide.");
        return;
    }

    let msg = `Bonjour AB - TECH - IT (Zongo Wahabou),\nJe souhaite passer commande pour les articles suivants :\n\n`;
    let total = 0;

    cartState.forEach(item => {
        const sub = item.price * item.qty;
        total += sub;
        msg += `- ${item.title} x${item.qty} : ${sub.toLocaleString()} FCFA\n`;
    });

    msg += `\n*TOTAL COMMANDE : ${total.toLocaleString()} FCFA*`;

    const phoneNum = siteSettings.phone.replace(/[^0-9]/g, '') || "22670000000";
    const waUrl = `https://wa.me/${phoneNum}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');
}

// 10. MODULE ESTIMATEUR DE DEVIS INSTANTANÉ
function calculateQuoteTotal() {
    const checkboxes = document.querySelectorAll('.options-group input[type="checkbox"]:checked');
    let total = 0;

    checkboxes.forEach(cb => {
        total += parseInt(cb.value, 10);
    });

    const display = document.getElementById('quoteTotalDisplay');
    if (display) display.textContent = `${total.toLocaleString()} FCFA`;
}

function selectServiceForQuote(serviceName) {
    const devisSec = document.getElementById('devis');
    if (devisSec) devisSec.scrollIntoView({ behavior: 'smooth' });

    document.querySelectorAll('.options-group input[type="checkbox"]').forEach(cb => {
        cb.checked = (cb.getAttribute('data-name') === serviceName);
    });

    calculateQuoteTotal();
}

function sendQuoteToWhatsApp() {
    const checkboxes = document.querySelectorAll('.options-group input[type="checkbox"]:checked');
    if (checkboxes.length === 0) {
        alert("Veuillez cocher au moins une prestation dans la liste.");
        return;
    }

    let msg = `Bonjour AB - TECH - IT,\nJe souhaite obtenir un devis pour les prestations suivantes :\n\n`;
    let total = 0;

    checkboxes.forEach(cb => {
        const name = cb.getAttribute('data-name');
        const price = parseInt(cb.value, 10);
        total += price;
        msg += `- ${name} : ${price.toLocaleString()} FCFA\n`;
    });

    msg += `\n*TOTAL ESTIMÉ : ${total.toLocaleString()} FCFA*`;

    const phoneNum = siteSettings.phone.replace(/[^0-9]/g, '') || "22670000000";
    const waUrl = `https://wa.me/${phoneNum}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');
}

// 11. FORMULAIRE DE CONTACT DIRECT
function handleContactSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('cName').value;
    const phone = document.getElementById('cPhone').value;
    const service = document.getElementById('cService').value;
    const message = document.getElementById('cMessage').value;

    const fullMsg = `Bonjour AB - TECH - IT,\nJe suis ${name} (${phone}).\nObjet : ${service}\n\nMessage :\n${message}`;
    const phoneNum = siteSettings.phone.replace(/[^0-9]/g, '') || "22670000000";
    const waUrl = `https://wa.me/${phoneNum}?text=${encodeURIComponent(fullMsg)}`;
    
    window.open(waUrl, '_blank');
    document.getElementById('contactForm').reset();
}

// 12. PANNEAU D'ADMINISTRATION CMS
function switchAdminTab(tabId) {
    document.querySelectorAll('.admin-tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.admin-tab-content').forEach(content => content.classList.remove('active'));

    const activeContent = document.getElementById(tabId);
    if (activeContent) activeContent.classList.add('active');

    event.currentTarget.classList.add('active');
}

function renderAdminLists() {
    const pList = document.getElementById('adminProductsList');
    const pCount = document.getElementById('adminProductsCount');
    if (pCount) pCount.textContent = productsData.length;

    if (pList) {
        pList.innerHTML = productsData.map(p => `
            <div class="admin-item-card">
                <div class="admin-item-thumb">
                    ${p.imageUrl ? `<img src="${p.imageUrl}">` : `<i class="${p.icon || 'fa-solid fa-box'}"></i>`}
                </div>
                <div class="admin-item-info">
                    <div class="admin-item-title">${p.title}</div>
                    <div class="admin-item-sub">
                        <strong>Stock:</strong> ${p.stock !== undefined ? p.stock : 10} unités | 
                        <strong>Détail:</strong> ${p.price.toLocaleString()} FCFA | 
                        <strong>Gros:</strong> ${(p.wholesalePrice || Math.round(p.price*0.85)).toLocaleString()} FCFA | 
                        <em>${p.category}</em>
                    </div>
                </div>
                <div class="admin-item-actions">
                    <button class="btn-icon btn-edit" onclick="editProduct(${p.id})"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn-icon btn-delete" onclick="deleteProduct(${p.id})"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `).join('');
    }

    const cList = document.getElementById('adminCoursesList');
    const cCount = document.getElementById('adminCoursesCount');
    if (cCount) cCount.textContent = coursesData.length;

    if (cList) {
        cList.innerHTML = coursesData.map(c => `
            <div class="admin-item-card">
                <div class="admin-item-thumb"><i class="${c.icon}"></i></div>
                <div class="admin-item-info">
                    <div class="admin-item-title">${c.title}</div>
                    <div class="admin-item-sub">${c.price} | ${c.duration}</div>
                </div>
                <div class="admin-item-actions">
                    <button class="btn-icon btn-delete" onclick="deleteCourse(${c.id})"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `).join('');
    }

    const portList = document.getElementById('adminPortfolioList');
    const portCount = document.getElementById('adminPortfolioCount');
    if (portCount) portCount.textContent = portfolioData.length;

    if (portList) {
        portList.innerHTML = portfolioData.map(port => `
            <div class="admin-item-card">
                <div class="admin-item-thumb">
                    ${port.imageUrl ? `<img src="${port.imageUrl}">` : `<i class="${port.icon}"></i>`}
                </div>
                <div class="admin-item-info">
                    <div class="admin-item-title">${port.title}</div>
                    <div class="admin-item-sub">${port.tag}</div>
                </div>
                <div class="admin-item-actions">
                    <button class="btn-icon btn-delete" onclick="deletePortfolioItem(${port.id})"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `).join('');
    }
}

// GESTION UPLOAD D'IMAGES (BASE64)
function handleImageUpload(event, previewId, hiddenInputId) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        const base64 = e.target.result;
        document.getElementById(hiddenInputId).value = base64;

        const previewContainer = document.getElementById(previewId);
        if (previewContainer) {
            previewContainer.innerHTML = `<img src="${base64}" alt="Aperçu">`;
        }
    };
    reader.readAsDataURL(file);
}

function handleUrlImageInput(event, previewId, hiddenInputId) {
    const url = event.target.value;
    document.getElementById(hiddenInputId).value = url;

    const previewContainer = document.getElementById(previewId);
    if (previewContainer) {
        if (url) {
            previewContainer.innerHTML = `<img src="${url}" alt="Aperçu">`;
        } else {
            previewContainer.innerHTML = `<span class="no-preview">Aucune image</span>`;
        }
    }
}

// GESTION DES PRODUITS (AJOUT / ÉDITION / SUPPRESSION)
function saveProduct(event) {
    event.preventDefault();
    const id = document.getElementById('pId').value;
    const title = document.getElementById('pTitle').value;
    const category = document.getElementById('pCategory').value;
    const stock = parseInt(document.getElementById('pStock').value, 10);
    const price = parseInt(document.getElementById('pPrice').value, 10);
    const wholesalePrice = parseInt(document.getElementById('pWholesalePrice').value, 10);
    const tag = document.getElementById('pTag').value;
    const imageUrl = document.getElementById('pImageData').value;
    const description = document.getElementById('pDescription').value;

    if (id) {
        const index = productsData.findIndex(p => p.id == id);
        if (index > -1) {
            productsData[index] = { 
                ...productsData[index], 
                title, 
                category, 
                stock, 
                price, 
                wholesalePrice, 
                tag, 
                imageUrl, 
                description 
            };
        }
    } else {
        const newProduct = {
            id: Date.now(),
            title,
            category,
            stock,
            price,
            wholesalePrice,
            tag,
            icon: "fa-solid fa-box",
            imageUrl,
            description
        };
        productsData.push(newProduct);
    }

    localStorage.setItem('ab_products_data', JSON.stringify(productsData));
    renderCategoryFilters();
    renderProducts(productsData);
    renderAdminLists();
    resetProductForm();
    alert("✅ Produit enregistré avec succès !");
}

function editProduct(productId) {
    const p = productsData.find(prod => prod.id === productId);
    if (!p) return;

    document.getElementById('pId').value = p.id;
    document.getElementById('pTitle').value = p.title;
    document.getElementById('pCategory').value = p.category;
    document.getElementById('pStock').value = p.stock !== undefined ? p.stock : 10;
    document.getElementById('pPrice').value = p.price;
    document.getElementById('pWholesalePrice').value = p.wholesalePrice || Math.round(p.price * 0.85);
    document.getElementById('pTag').value = p.tag || '';
    document.getElementById('pImageData').value = p.imageUrl || '';
    document.getElementById('pDescription').value = p.description;

    const preview = document.getElementById('pPreview');
    if (p.imageUrl) {
        preview.innerHTML = `<img src="${p.imageUrl}">`;
    } else {
        preview.innerHTML = `<span class="no-preview">Aucune image</span>`;
    }

    document.getElementById('productFormTitle').innerHTML = `<i class="fa-solid fa-pen"></i> Modifier le Produit #${p.id}`;
    document.getElementById('productSubmitBtn').textContent = "Mettre à jour le Produit";
    document.getElementById('productCancelBtn').style.display = "inline-block";
}

function resetProductForm() {
    document.getElementById('productForm').reset();
    document.getElementById('pId').value = '';
    document.getElementById('pImageData').value = '';
    document.getElementById('pPreview').innerHTML = `<span class="no-preview">Aucune image</span>`;
    document.getElementById('productFormTitle').innerHTML = `<i class="fa-solid fa-plus-circle"></i> Ajouter un Produit en Boutique`;
    document.getElementById('productSubmitBtn').textContent = "Enregistrer le Produit";
    document.getElementById('productCancelBtn').style.display = "none";
}

function deleteProduct(productId) {
    if (!confirm("Voulez-vous vraiment supprimer ce produit de la boutique ?")) return;
    productsData = productsData.filter(p => p.id !== productId);
    localStorage.setItem('ab_products_data', JSON.stringify(productsData));
    renderCategoryFilters();
    renderProducts(productsData);
    renderAdminLists();
}

// GESTION DES FORMATIONS
function saveCourse(event) {
    event.preventDefault();
    const title = document.getElementById('cTitle').value;
    const duration = document.getElementById('cDuration').value;
    const price = document.getElementById('cPrice').value;
    const level = document.getElementById('cLevel').value;
    const icon = document.getElementById('cIcon').value || "fa-solid fa-graduation-cap";
    const modulesText = document.getElementById('cModules').value;

    const modules = modulesText.split('\n').filter(m => m.trim().length > 0);

    const newCourse = {
        id: Date.now(),
        title,
        duration,
        price,
        level,
        icon,
        modules
    };

    coursesData.push(newCourse);
    localStorage.setItem('ab_courses_data', JSON.stringify(coursesData));
    renderCourses(coursesData);
    renderAdminLists();
    document.getElementById('courseForm').reset();
    alert("✅ Formation ajoutée avec succès !");
}

function deleteCourse(courseId) {
    if (!confirm("Voulez-vous vraiment supprimer cette formation ?")) return;
    coursesData = coursesData.filter(c => c.id !== courseId);
    localStorage.setItem('ab_courses_data', JSON.stringify(coursesData));
    renderCourses(coursesData);
    renderAdminLists();
}

// GESTION DU PORTFOLIO VISUELS
function savePortfolioItem(event) {
    event.preventDefault();
    const title = document.getElementById('portTitle').value;
    const tag = document.getElementById('portTag').value;
    const imageUrl = document.getElementById('portImageData').value;
    const description = document.getElementById('portDesc').value;

    const newItem = {
        id: Date.now(),
        title,
        tag,
        icon: "fa-solid fa-palette",
        imageUrl,
        bgClass: "placeholder-graphic-1",
        description
    };

    portfolioData.push(newItem);
    localStorage.setItem('ab_portfolio_data', JSON.stringify(portfolioData));
    renderPortfolio(portfolioData);
    renderAdminLists();
    document.getElementById('portfolioForm').reset();
    document.getElementById('portPreview').innerHTML = `<span class="no-preview">Aucune image</span>`;
    alert("✅ Visuel publié avec succès !");
}

function deletePortfolioItem(itemId) {
    if (!confirm("Voulez-vous supprimer ce visuel ?")) return;
    portfolioData = portfolioData.filter(p => p.id !== itemId);
    localStorage.setItem('ab_portfolio_data', JSON.stringify(portfolioData));
    renderPortfolio(portfolioData);
    renderAdminLists();
}
