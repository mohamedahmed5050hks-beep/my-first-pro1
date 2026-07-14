// Phone number for WhatsApp
const PHONE_NUMBER = '201095036553'; // مع رمز الدولة المصرية
const PHARMACY_NAME = 'صيدلية الرافعي';

// Products Database
const products = [
    // Medicines
    {
        id: 1,
        name: 'الباراسيتامول 500mg',
        category: 'medicines',
        description: 'لخفض الحرارة والألم',
        price: 5,
        icon: '💊'
    },
    {
        id: 2,
        name: 'الإيبوبروفين 400mg',
        category: 'medicines',
        description: 'مسكن ومضاد للالتهابات',
        price: 8,
        icon: '💊'
    },
    {
        id: 3,
        name: 'السيفالوسبورين 500mg',
        category: 'medicines',
        description: 'مضاد حيوي قوي',
        price: 12,
        icon: '💊'
    },
    {
        id: 4,
        name: 'دواء السعال والبرد',
        category: 'medicines',
        description: 'شراب لعلاج السعال والبرد',
        price: 15,
        icon: '🍯'
    },
    {
        id: 5,
        name: 'مضاد الحموضة',
        category: 'medicines',
        description: 'لعلاج الحموضة والحموضة المعوية',
        price: 6,
        icon: '💊'
    },
    {
        id: 6,
        name: 'حبوب الضغط',
        category: 'medicines',
        description: 'للتحكم في ضغط الدم المرتفع',
        price: 10,
        icon: '💊'
    },

    // Vitamins
    {
        id: 7,
        name: 'فيتامين C 1000mg',
        category: 'vitamins',
        description: 'معزز المناعة والصحة',
        price: 25,
        icon: '🟠'
    },
    {
        id: 8,
        name: 'فيتامين D3',
        category: 'vitamins',
        description: 'لصحة العظام والأسنان',
        price: 20,
        icon: '☀️'
    },
    {
        id: 9,
        name: 'مركب B المتكامل',
        category: 'vitamins',
        description: 'لتعزيز الطاقة والنشاط',
        price: 18,
        icon: '⚡'
    },
    {
        id: 10,
        name: 'الكالسيوم والماغنيسيوم',
        category: 'vitamins',
        description: 'لقوة العظام والعضلات',
        price: 22,
        icon: '🦴'
    },
    {
        id: 11,
        name: 'الزنك 50mg',
        category: 'vitamins',
        description: 'لتقوية المناعة والصحة',
        price: 16,
        icon: '💪'
    },
    {
        id: 12,
        name: 'سبيرولينا العضوية',
        category: 'vitamins',
        description: 'مكمل غذائي طبيعي شامل',
        price: 30,
        icon: '🌿'
    },

    // Care Products
    {
        id: 13,
        name: 'كريم تفتيح البشرة',
        category: 'care',
        description: 'كريم آمن وفعال لتفتيح البشرة',
        price: 45,
        icon: '🧴'
    },
    {
        id: 14,
        name: 'سيروم الكولاجين',
        category: 'care',
        description: 'لمرونة البشرة والنعومة',
        price: 60,
        icon: '💧'
    },
    {
        id: 15,
        name: 'كريم مرطب للوجه',
        category: 'care',
        description: 'ترطيب عميق وحماية من الجفاف',
        price: 35,
        icon: '🧴'
    },
    {
        id: 16,
        name: 'غسول الوجه اللطيف',
        category: 'care',
        description: 'تنظيف فعال وآمن يومياً',
        price: 25,
        icon: '🧼'
    },
    {
        id: 17,
        name: 'واقي شمس SPF 50',
        category: 'care',
        description: 'حماية من الأشعة فوق البنفسجية',
        price: 40,
        icon: '☀️'
    },
    {
        id: 18,
        name: 'مسك ليلي للوجه',
        category: 'care',
        description: 'عناية ليلية مكثفة والترطيب',
        price: 50,
        icon: '🌙'
    }
];

// Display Products Function
function displayProducts(filteredProducts = products) {
    const productsGrid = document.getElementById('productsGrid');
    
    if (!productsGrid) return;
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                ${product.icon}
            </div>
            <div class="product-content">
                <div class="product-category">${getCategoryLabel(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${product.price} ج.م</span>
                    <button class="product-btn" onclick="orderProduct('${product.name}', ${product.price})">
                        <i class="fab fa-whatsapp"></i> اطلب
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Get Category Label
function getCategoryLabel(category) {
    const labels = {
        medicines: 'دواء',
        vitamins: 'فيتامين',
        care: 'عناية'
    };
    return labels[category] || category;
}

// Filter Products Function
function filterProducts(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter and display
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// Order Product via WhatsApp
function orderProduct(productName, price) {
    const message = `السلام عليكم، أريد شراء: ${productName} (${price} ج.م) من صيدلية الرافعي`;
    const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Generate QR Code URL using qr-server API
function generateQRCode() {
    const whatsappLink = `https://wa.me/${PHONE_NUMBER}?text=السلام عليكم، أريد تقديم طلب من صيدلية الرافعي`;
    const encodedLink = encodeURIComponent(whatsappLink);
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodedLink}`;
    return qrCodeUrl;
}

// Open WhatsApp Order
function orderWhatsApp() {
    const message = `السلام عليكم، أريد تقديم طلب من ${PHARMACY_NAME}. رقمي: `;
    const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Show QR Code Modal
function showQRCode() {
    const modal = document.getElementById('qrModal');
    const qrImage = document.getElementById('qrImage');
    
    qrImage.src = generateQRCode();
    modal.style.display = 'block';

    // Close modal when clicking outside
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
}

// Close QR Code Modal
function closeQRCode() {
    const modal = document.getElementById('qrModal');
    modal.style.display = 'none';
}

// Download QR Code
function downloadQR() {
    const qrImage = document.getElementById('qrImage');
    const link = document.createElement('a');
    link.href = qrImage.src;
    link.download = `${PHARMACY_NAME}-QR-Code.png`;
    link.click();
}

// Smooth scroll for navigation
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

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.about-card, .service-card, .contact-card, .product-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(element => observer.observe(element));
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Run animation on page load
window.addEventListener('load', function() {
    animateOnScroll();
    displayProducts();
});

// Close modal when pressing Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeQRCode();
    }
});

// Add active state to navigation links
window.addEventListener('scroll', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    let current = '';

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.backgroundColor = 'transparent';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
        }
    });
});

// WhatsApp Button Analytics (optional)
console.log('صيدلية الرافعي - Website Loaded Successfully ✓');
