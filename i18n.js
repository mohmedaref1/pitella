/**
 * PITELLA - Internationalization (i18n) System
 * Supports Arabic (ar) and English (en)
 */

const translations = {
    ar: {
        // Navigation
        nav: {
            home: 'الرئيسية',
            about: 'عن بتلة',
            services: 'خدماتنا',
            methodology: 'منهجيتنا',
            contact: 'تواصل معنا'
        },
        
        // Hero Section
        hero: {
            brandName: 'بِتِّلَة',
            badge: 'رواد تصميم الحدائق في مصر',
            titleLine1: 'تصميم وتنفيذ',
            titleHighlight: 'اللاندسكيب والحدائق',
            titleLine2: 'في مصر',
            subtitle: 'بتلة شركة متخصصة في تصميم وتنفيذ أعمال اللاندسكيب والحدائق في مصر، نقدم مساحات خارجية تجمع بين الجمال والاستدامة والتنفيذ الاحترافي.',
            ctaPrimary: 'احصل على استشارة مجانية',
            ctaSecondary: 'اكتشف خدماتنا',
            stat1Label: 'مشروع منجز',
            stat2Label: 'سنوات خبرة',
            stat3Label: 'رضا العملاء'
        },
        
        // About Section
        about: {
            tag: 'من نحن',
            titlePart1: 'عن شركة',
            titlePart2: 'بتلة',
            description: 'نحن فريق من المهندسين والمصممين المتخصصين في تحويل المساحات الخارجية إلى واحات خضراء نابضة بالحياة.',
            text: 'منذ تأسيسنا، نسعى لتقديم تصاميم مبتكرة تجمع بين الجمال الطبيعي والوظائف العملية، مع الحفاظ على البيئة واستخدام أحدث التقنيات في مجال اللاندسكيب.',
            feature1: 'فريق متخصص',
            feature2: 'تصاميم مبتكرة',
            feature3: 'جودة عالية',
            years: 'سنوات',
            projects: 'مشروع'
        },
        
        // Services Section
        services: {
            tag: 'ماذا نقدم',
            titlePart1: 'خدماتنا',
            titlePart2: 'المتميزة',
            subtitle: 'نقدم حلولاً شاملة لتصميم وتنفيذ المساحات الخضراء بأعلى معايير الجودة والاحترافية.',
            
            service1Title: 'تصميم الحدائق',
            service1Desc: 'تصميم حدائق مبتكرة تناسب ذوقك وأسلوب حياتك، مع مراعاة البيئة المحلية والمناخ.',
            service1Feature1: 'تصميم ثلاثي الأبعاد',
            service1Feature2: 'نباتات محلية',
            service1Feature3: 'حلول مستدامة',
            
            service2Title: 'تنسيق اللاندسكيب',
            service2Desc: 'تنفيذ احترافي للمساحات الخارجية مع الاهتمام بأدق التفاصيل واختيار أفضل المواد.',
            service2Feature1: 'تنفيذ متقن',
            service2Feature2: 'مواد عالية الجودة',
            service2Feature3: 'ضمان شامل',
            
            service3Title: 'صيانة الحدائق',
            service3Desc: 'خدمات صيانة دورية لضمان استمرار جمال حديقتك وحيوية نباتاتها على مدار السنة.',
            service3Feature1: 'صيانة دورية',
            service3Feature2: 'رعاية النباتات',
            service3Feature3: 'تقليم احترافي',
            
            service4Title: 'أنظمة الري الذكي',
            service4Desc: 'حلول ري موفرة للمياه تحافظ على صحة النباتات وتقلل التكاليف التشغيلية على المدى الطويل.',
            service4Feature1: 'ري بالتنقيط',
            service4Feature2: 'تحكم آلي',
            service4Feature3: 'توفير المياه',
            
            orderService: 'اطلب الخدمة'
        },
        
        // Methodology Section
        methodology: {
            tag: 'خطوات العمل',
            titlePart1: 'كيف',
            titlePart2: 'نعمل',
            subtitle: 'نعمل وفق منهجية واضحة تضمن الجودة والكفاءة وتنفيذ حلول لاندسكيب مستدامة.',
            
            step1Title: 'تحليل الموقع',
            step1Desc: 'دراسة طبيعة الموقع والتربة والمناخ وإجراء التحليل الأساسي المثالي للمشروع.',
            
            step2Title: 'التصميم',
            step2Desc: 'إعداد تصميمات تجمع بين الجمال والوظيفية بما يناسب المشروع واحتياجات العميل.',
            
            step3Title: 'التنفيذ',
            step3Desc: 'تنفيذ احترافي باستخدام خامات مناسبة وأفضل أساليب التنفيذ مع متابعة دقيقة.',
            
            step4Title: 'التسليم',
            step4Desc: 'تسليم المشروع في الوقت المحدد مع ضمان الجودة الكاملة ودعم ما بعد التسليم.'
        },
        
        // Contact Section
        contact: {
            tag: 'ابدأ مشروعك',
            titlePart1: 'تواصل',
            titlePart2: 'معنا',
            headline: 'دعنا نُصمم مساحتك الخضراء القادمة معًا',
            emailLabel: 'البريد الإلكتروني',
            phoneLabel: 'الهاتف',
            whatsappLabel: 'واتساب',
            whatsappValue: 'راسلنا الآن'
        },
        
        // Footer
        footer: {
            copyright: '© 2026 بتلة. جميع الحقوق محفوظة.'
        },
        
        // Smart Nav Button
        smartNav: {
            about: 'عن بتلة',
            services: 'خدماتنا',
            methodology: 'كيف نعمل',
            contact: 'تواصل معنا'
        }
    },
    
    en: {
        // Navigation
        nav: {
            home: 'Home',
            about: 'About',
            services: 'Services',
            methodology: 'Process',
            contact: 'Contact Us'
        },
        
        // Hero Section
        hero: {
            brandName: 'Pitella',
            badge: 'Leading Garden Design in Egypt',
            titleLine1: 'Design & Build',
            titleHighlight: 'Landscape & Gardens',
            titleLine2: 'in Egypt',
            subtitle: 'Pitella is a specialized company in designing and implementing landscape and garden projects in Egypt, creating outdoor spaces that combine beauty, sustainability, and professional execution.',
            ctaPrimary: 'Get Free Consultation',
            ctaSecondary: 'Explore Our Services',
            stat1Label: 'Completed Projects',
            stat2Label: 'Years Experience',
            stat3Label: 'Client Satisfaction'
        },
        
        // About Section
        about: {
            tag: 'Who We Are',
            titlePart1: 'About',
            titlePart2: 'Pitella',
            description: 'We are a team of engineers and designers specialized in transforming outdoor spaces into vibrant green oases.',
            text: 'Since our establishment, we strive to provide innovative designs that combine natural beauty with practical functionality, while preserving the environment and using the latest technologies in landscaping.',
            feature1: 'Expert Team',
            feature2: 'Innovative Designs',
            feature3: 'High Quality',
            years: 'Years',
            projects: 'Projects'
        },
        
        // Services Section
        services: {
            tag: 'What We Offer',
            titlePart1: 'Our',
            titlePart2: 'Services',
            subtitle: 'We provide comprehensive solutions for designing and implementing green spaces with the highest standards of quality and professionalism.',
            
            service1Title: 'Garden Design',
            service1Desc: 'Innovative garden designs that suit your taste and lifestyle, considering local environment and climate.',
            service1Feature1: '3D Design',
            service1Feature2: 'Native Plants',
            service1Feature3: 'Sustainable Solutions',
            
            service2Title: 'Landscape Implementation',
            service2Desc: 'Professional execution of outdoor spaces with attention to the finest details and selection of best materials.',
            service2Feature1: 'Expert Execution',
            service2Feature2: 'Premium Materials',
            service2Feature3: 'Full Warranty',
            
            service3Title: 'Garden Maintenance',
            service3Desc: 'Regular maintenance services to ensure your garden remains beautiful and plants vibrant year-round.',
            service3Feature1: 'Regular Maintenance',
            service3Feature2: 'Plant Care',
            service3Feature3: 'Professional Trimming',
            
            service4Title: 'Smart Irrigation Systems',
            service4Desc: 'Water-efficient irrigation solutions that maintain plant health and reduce operational costs long-term.',
            service4Feature1: 'Drip Irrigation',
            service4Feature2: 'Auto Control',
            service4Feature3: 'Water Saving',
            
            orderService: 'Order Service'
        },
        
        // Methodology Section
        methodology: {
            tag: 'Work Process',
            titlePart1: 'How We',
            titlePart2: 'Work',
            subtitle: 'We follow a clear methodology that ensures quality, efficiency, and sustainable landscape solutions.',
            
            step1Title: 'Site Analysis',
            step1Desc: 'Study of site nature, soil, and climate with fundamental analysis for optimal project planning.',
            
            step2Title: 'Design',
            step2Desc: 'Creating designs that combine beauty and functionality to suit the project and client needs.',
            
            step3Title: 'Execution',
            step3Desc: 'Professional implementation using suitable materials and best practices with careful monitoring.',
            
            step4Title: 'Delivery',
            step4Desc: 'Project delivery on time with full quality guarantee and after-delivery support.'
        },
        
        // Contact Section
        contact: {
            tag: 'Start Your Project',
            titlePart1: 'Contact',
            titlePart2: 'Us',
            headline: 'Let\'s design your next green space together',
            emailLabel: 'Email',
            phoneLabel: 'Phone',
            whatsappLabel: 'WhatsApp',
            whatsappValue: 'Message Us Now'
        },
        
        // Footer
        footer: {
            copyright: '© 2026 Pitella. All rights reserved.'
        },
        
        // Smart Nav Button
        smartNav: {
            about: 'About',
            services: 'Services',
            methodology: 'Process',
            contact: 'Contact'
        }
    }
};

// Current language state
let currentLang = localStorage.getItem('pitella-lang') || 'ar';

// Get translation by key path
function t(keyPath) {
    const keys = keyPath.split('.');
    let value = translations[currentLang];
    
    for (const key of keys) {
        if (value && value[key]) {
            value = value[key];
        } else {
            return keyPath; // Return key if translation not found
        }
    }
    
    return value;
}

// Apply translations to page
function applyTranslations() {
    // Update document direction and language
    const html = document.documentElement;
    html.lang = currentLang;
    html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    
    // Update body class for CSS styling
    document.body.classList.remove('lang-ar', 'lang-en');
    document.body.classList.add(`lang-${currentLang}`);
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = t(key);
    });
    
    // Update specific elements by ID/class
    updateHeroSection();
    updateAboutSection();
    updateServicesSection();
    updateMethodologySection();
    updateContactSection();
    updateFooter();
    updateSmartNavButton();
    
    // Update language toggle button text
    const langCurrent = document.querySelector('.lang-current');
    if (langCurrent) {
        langCurrent.textContent = currentLang === 'ar' ? 'EN' : 'ع';
    }
}

function updateHeroSection() {
    const brandName = document.querySelector('.hero-brand-name');
    const badgeText = document.querySelector('.badge-text');
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const ctaPrimary = document.querySelector('.btn-primary span');
    const ctaSecondary = document.querySelector('.btn-secondary span');
    const statLabels = document.querySelectorAll('.stat-label');
    
    if (brandName) brandName.textContent = t('hero.brandName');
    if (badgeText) badgeText.textContent = t('hero.badge');
    if (heroTitle) {
        heroTitle.innerHTML = `
            ${t('hero.titleLine1')}
            <span class="title-highlight">${t('hero.titleHighlight')}</span>
            ${t('hero.titleLine2')}
        `;
    }
    if (heroSubtitle) heroSubtitle.textContent = t('hero.subtitle');
    if (ctaPrimary) ctaPrimary.textContent = t('hero.ctaPrimary');
    if (ctaSecondary) ctaSecondary.textContent = t('hero.ctaSecondary');
    if (statLabels[0]) statLabels[0].textContent = t('hero.stat1Label');
    if (statLabels[1]) statLabels[1].textContent = t('hero.stat2Label');
    if (statLabels[2]) statLabels[2].textContent = t('hero.stat3Label');
}

function updateAboutSection() {
    const section = document.getElementById('about');
    if (!section) return;
    
    const tag = section.querySelector('.section-tag');
    const title = section.querySelector('.section-title');
    const desc = section.querySelector('.about-description');
    const text = section.querySelector('.about-text');
    const features = section.querySelectorAll('.feature-badge span:last-child');
    const vStatLabels = section.querySelectorAll('.v-stat-label');
    
    if (tag) tag.textContent = t('about.tag');
    if (title) title.innerHTML = `${t('about.titlePart1')} <span class="text-gradient">${t('about.titlePart2')}</span>`;
    if (desc) desc.textContent = t('about.description');
    if (text) text.textContent = t('about.text');
    if (features[0]) features[0].textContent = t('about.feature1');
    if (features[1]) features[1].textContent = t('about.feature2');
    if (features[2]) features[2].textContent = t('about.feature3');
    if (vStatLabels[0]) vStatLabels[0].textContent = t('about.projects');
    if (vStatLabels[1]) vStatLabels[1].textContent = t('about.years');
}

function updateServicesSection() {
    const section = document.getElementById('services');
    if (!section) return;
    
    const tag = section.querySelector('.section-tag');
    const title = section.querySelector('.section-title');
    const subtitle = section.querySelector('.section-subtitle');
    const cards = section.querySelectorAll('.service-card');
    
    if (tag) tag.textContent = t('services.tag');
    if (title) title.innerHTML = `${t('services.titlePart1')} <span class="text-gradient">${t('services.titlePart2')}</span>`;
    if (subtitle) subtitle.textContent = t('services.subtitle');
    
    const serviceKeys = ['service1', 'service2', 'service3', 'service4'];
    cards.forEach((card, i) => {
        const key = serviceKeys[i];
        if (!key) return;
        
        const cardTitle = card.querySelector('.service-title');
        const cardDesc = card.querySelector('.service-desc');
        const features = card.querySelectorAll('.sf-item');
        const link = card.querySelector('.service-link span');
        
        if (cardTitle) cardTitle.textContent = t(`services.${key}Title`);
        if (cardDesc) cardDesc.textContent = t(`services.${key}Desc`);
        if (features[0]) features[0].textContent = t(`services.${key}Feature1`);
        if (features[1]) features[1].textContent = t(`services.${key}Feature2`);
        if (features[2]) features[2].textContent = t(`services.${key}Feature3`);
        if (link) link.textContent = t('services.orderService');
    });
}

function updateMethodologySection() {
    const section = document.getElementById('methodology');
    if (!section) return;
    
    const tag = section.querySelector('.section-tag');
    const title = section.querySelector('.section-title');
    const subtitle = section.querySelector('.section-subtitle');
    const steps = section.querySelectorAll('.method-step');
    
    if (tag) tag.textContent = t('methodology.tag');
    if (title) title.innerHTML = `${t('methodology.titlePart1')} <span class="text-gradient">${t('methodology.titlePart2')}</span>`;
    if (subtitle) subtitle.textContent = t('methodology.subtitle');
    
    const stepKeys = ['step1', 'step2', 'step3', 'step4'];
    steps.forEach((step, i) => {
        const key = stepKeys[i];
        if (!key) return;
        
        const stepTitle = step.querySelector('.step-title');
        const stepDesc = step.querySelector('.step-desc');
        
        if (stepTitle) stepTitle.textContent = t(`methodology.${key}Title`);
        if (stepDesc) stepDesc.textContent = t(`methodology.${key}Desc`);
    });
}

function updateContactSection() {
    const section = document.getElementById('contact');
    if (!section) return;
    
    const tag = section.querySelector('.section-tag');
    const title = section.querySelector('.section-title');
    const headline = section.querySelector('.contact-headline');
    const cards = section.querySelectorAll('.contact-card');
    
    if (tag) tag.textContent = t('contact.tag');
    if (title) title.innerHTML = `${t('contact.titlePart1')} <span class="text-gradient">${t('contact.titlePart2')}</span>`;
    if (headline) headline.textContent = t('contact.headline');
    
    if (cards[0]) {
        const label = cards[0].querySelector('.contact-card-label');
        if (label) label.textContent = t('contact.emailLabel');
    }
    if (cards[1]) {
        const label = cards[1].querySelector('.contact-card-label');
        if (label) label.textContent = t('contact.phoneLabel');
    }
    if (cards[2]) {
        const label = cards[2].querySelector('.contact-card-label');
        const value = cards[2].querySelector('.contact-card-value');
        if (label) label.textContent = t('contact.whatsappLabel');
        if (value) value.textContent = t('contact.whatsappValue');
    }
}

function updateFooter() {
    const footerText = document.querySelector('.footer-text');
    if (footerText) footerText.textContent = t('footer.copyright');
}

function updateSmartNavButton() {
    // This will be called from the main script's section observer
    // Just update sectionNames mapping
    if (typeof sectionNames !== 'undefined') {
        sectionNames.hero.text = t('smartNav.about');
        sectionNames.about.text = t('smartNav.services');
        sectionNames.services.text = t('smartNav.methodology');
        sectionNames.methodology.text = t('smartNav.contact');
    }
}

// Toggle language
function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('pitella-lang', currentLang);
    applyTranslations();
}

// Initialize i18n
function initI18n() {
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }
    
    // Apply initial translations
    applyTranslations();
}

// Export for use in main script
if (typeof window !== 'undefined') {
    window.initI18n = initI18n;
    window.applyTranslations = applyTranslations;
    window.currentLang = currentLang;
    window.t = t;
}
