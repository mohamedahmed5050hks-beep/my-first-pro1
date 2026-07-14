// Phone number for WhatsApp
const PHONE_NUMBER = '201095036553'; // مع رمز الدولة المصرية
const PHARMACY_NAME = 'صيدلية الرافعي';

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
    const elements = document.querySelectorAll('.about-card, .service-card, .contact-card');
    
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
window.addEventListener('load', animateOnScroll);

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
