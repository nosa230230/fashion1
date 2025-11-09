// بيانات العروض الخاصة المحدثة
const specialOffers = [
    {
        id: 1,
        name: "خصم خاص على الملابس الشتوية",
        description: "احصل على خصم يصل إلى 40% على جميع المعاطف والجاكيتات الشتوية",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80",
        endTime: "2024-12-31T23:59:59",
        discount: "40%"
    },
    {
        id: 2,
        name: "عرض الأحذية الحصري",
        description: "اشترِ حذاءين واحصل على الثالث مجاناً - عرض محدود",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
        endTime: "2024-11-30T23:59:59",
        discount: "3×2"
    },
    {
        id: 3,
        name: "تخفيضات نهاية الموسم",
        description: "تخفيضات تصل إلى 60% على تشكيلة الصيف والربيع",
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=500&q=80",
        endTime: "2024-10-31T23:59:59",
        discount: "60%"
    },
    {
        id: 4,
        name: "عرض المجوهرات المميز",
        description: "خصم 35% على جميع المجوهرات والاكسسوارات الفاخرة",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=500&q=80",
        endTime: "2024-09-30T23:59:59",
        discount: "35%"
    }
];

// بيانات التقييمات
const testimonials = [
    {
        id: 1,
        name: "أحمد محمد",
        text: "تجربة رائعة مع Fashionify! المنتجات ذات جودة عالية والتوصيل سريع",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "فاطمة علي",
        text: "أحب التنوع في المنتجات والأسعار المناسبة للجميع",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "خالد إبراهيم",
        text: "خدمة العملاء ممتازة والمنتجات تلبي التوقعات",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80"
    }
];

// تهيئة الصفحة الرئيسية
document.addEventListener('DOMContentLoaded', function() {
    displaySpecialOffers();
    displayTestimonials();
    startCountdownTimers();
    initializeOffersAnimation();
    observeElements();
});

// عرض العروض الخاصة المحدثة
function displaySpecialOffers() {
    const offersContainer = document.getElementById('offers-container');
    if (!offersContainer) return;
    
    offersContainer.innerHTML = '';
    
    specialOffers.forEach(offer => {
        const offerCard = document.createElement('div');
        offerCard.className = 'offer-card fade-in-up';
        
        offerCard.innerHTML = `
            <div style="position: relative;">
                <img src="${offer.image}" alt="${offer.name}" loading="lazy">
                <div style="position: absolute; top: 15px; right: 15px; background: #e74c3c; color: white; padding: 8px 15px; border-radius: 20px; font-weight: bold; font-size: 14px;">
                    ${offer.discount}
                </div>
            </div>
            <div class="offer-content">
                <h3>${offer.name}</h3>
                <p>${offer.description}</p>
                <div class="offer-timer" id="timer-${offer.id}"></div>
            </div>
        `;
        
        offerCard.addEventListener('click', function() {
            showNotification(`جاري تحميل عرض ${offer.name}`);
            // يمكن إضافة انتقال إلى صفحة المنتجات مع فلترة العروض
        });
        
        offersContainer.appendChild(offerCard);
    });
}

// عرض التقييمات
function displayTestimonials() {
    const testimonialContainer = document.getElementById('testimonial-container');
    if (!testimonialContainer) return;
    
    testimonialContainer.innerHTML = '';
    
    testimonials.forEach(testimonial => {
        const testimonialCard = document.createElement('div');
        testimonialCard.className = 'testimonial-card';
        
        testimonialCard.innerHTML = `
            <img src="${testimonial.image}" alt="${testimonial.name}" loading="lazy">
            <p class="testimonial-text">"${testimonial.text}"</p>
            <p class="testimonial-author">- ${testimonial.name}</p>
        `;
        
        testimonialContainer.appendChild(testimonialCard);
    });
}

// عدادات التنازل للعروض
function startCountdownTimers() {
    specialOffers.forEach(offer => {
        const timerElement = document.getElementById(`timer-${offer.id}`);
        if (timerElement) {
            updateCountdown(offer.endTime, timerElement);
            
            // تحديث العداد كل ثانية
            setInterval(() => {
                updateCountdown(offer.endTime, timerElement);
            }, 1000);
        }
    });
}

function updateCountdown(endTime, element) {
    const now = new Date().getTime();
    const end = new Date(endTime).getTime();
    const timeLeft = end - now;
    
    if (timeLeft < 0) {
        element.innerHTML = "انتهى العرض";
        return;
    }
    
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    element.innerHTML = `${days} يوم ${hours} ساعة ${minutes} دقيقة ${seconds} ثانية`;
}

// تفعيل تأثيرات الظهور للعروض
function initializeOffersAnimation() {
    const offers = document.querySelectorAll('.offer-card');
    offers.forEach((offer, index) => {
        offer.style.animationDelay = `${index * 0.2}s`;
    });
}