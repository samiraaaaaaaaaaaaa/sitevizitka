// ========== ПЕРЕМЕННЫЕ ==========
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const achievementsBtn = document.getElementById('achievementsBtn');
const technologiesBtn = document.getElementById('technologiesBtn');
const contactBtn = document.getElementById('contactBtn');
const contactForm = document.getElementById('contactForm');
const notification = document.getElementById('notification');
const contactModal = document.getElementById('contactModal');
const closeModal = document.getElementById('closeModal');
const submitBtn = document.getElementById('submitBtn');

// ========== БУРГЕР-МЕНЮ ==========
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Закрытие меню при клике на ссылку
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Обновляем активную ссылку
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
    });
});

// ========== ПЛАВНАЯ ПРОКРУТКА ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ========== ОБРАБОТЧИКИ КНОПОК ==========
// Кнопка "Мои достижения"
achievementsBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showNotification('Переход к разделу "Мои достижения"', 'success');
    
    const achievementsSection = document.getElementById('achievements');
    window.scrollTo({
        top: achievementsSection.offsetTop - 80,
        behavior: 'smooth'
    });
});

// Кнопка "Мои технологии"
technologiesBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showNotification('Переход к разделу "Технологии"', 'success');
    
    const technologiesSection = document.getElementById('technologies');
    window.scrollTo({
        top: technologiesSection.offsetTop - 80,
        behavior: 'smooth'
    });
});

// Кнопка "Связаться со мной" в hero
contactBtn.addEventListener('click', () => {
    contactModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
});

// ========== ФОРМА ОБРАТНОЙ СВЯЗИ ==========
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Валидация
    if (!name || !email || !message) {
        showNotification('Пожалуйста, заполните все поля', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('Пожалуйста, введите корректный email', 'error');
        return;
    }
    
    // Имитация отправки формы
    showNotification(`Спасибо, ${name}! Ваше сообщение отправлено. Я свяжусь с вами в ближайшее время.`, 'success');
    
    // Очистка формы
    contactForm.reset();
    
    // Автоматическое скрытие уведомления через 5 секунд
    setTimeout(() => {
        notification.style.display = 'none';
        notification.classList.remove('success');
    }, 5000);
});

// ========== МОДАЛЬНОЕ ОКНО ==========
// Закрытие модального окна
closeModal.addEventListener('click', () => {
    contactModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Закрытие по клику вне модального окна
window.addEventListener('click', (e) => {
    if (e.target === contactModal) {
        contactModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Закрытие по клавише Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal.style.display === 'flex') {
        contactModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// ========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==========
// Показать уведомление
function showNotification(text, type) {
    notification.textContent = text;
    notification.className = 'notification ' + type;
    notification.style.display = 'block';
    
    // Автоскрытие для успешных сообщений
    if (type === 'success') {
        setTimeout(() => {
            notification.style.display = 'none';
        }, 5000);
    }
}

// Валидация email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ========== ИЗМЕНЕНИЕ СТИЛЯ НАВИГАЦИИ ПРИ СКРОЛЛЕ ==========
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
    
    // Подсветка активного раздела в навигации
    const sections = document.querySelectorAll('section');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========== АНИМАЦИЯ ПРИ ЗАГРУЗКЕ ==========
document.addEventListener('DOMContentLoaded', () => {
    // Добавляем активный класс к первой ссылке
    navLinks[0].classList.add('active');
    
    // Анимация при загрузке
    const heroText = document.querySelector('.hero-text');
    const heroImage = document.querySelector('.hero-image img');
    
    heroText.style.opacity = '0';
    heroText.style.transform = 'translateY(20px)';
    heroImage.style.opacity = '0';
    heroImage.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        heroText.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        heroImage.style.transition = 'opacity 1s ease 0.2s, transform 1s ease 0.2s';
        heroText.style.opacity = '1';
        heroText.style.transform = 'translateY(0)';
        heroImage.style.opacity = '1';
        heroImage.style.transform = 'translateY(0)';
    }, 300);

    // Анимация карточек при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Наблюдаем за карточками
    document.querySelectorAll('.achievement-card, .tech-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});

// ========== ДОПОЛНИТЕЛЬНЫЕ ЭФФЕКТЫ ==========
// Эффект при наведении на кнопки
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Анимация индикаторов прогресса
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.level-progress');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.transition = 'width 1.5s ease-in-out';
            bar.style.width = width;
        }, 300);
    });
}

// Анимация при появлении секции технологий
const techObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setTimeout(animateProgressBars, 300);
        }
    });
}, { threshold: 0.3 });

const techSection = document.getElementById('technologies');
if (techSection) {
    techObserver.observe(techSection);
}