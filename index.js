document.addEventListener('DOMContentLoaded', () => {

    // 1. Логика корзины
    const cartBtns = document.querySelectorAll('.btn-add');
    const cartCount = document.querySelector('.cart-count');
    let count = 0;

    cartBtns.forEach(button => {
        button.addEventListener('click', () => {
            count++;
            cartCount.innerText = count;

            // Анимация кнопки
            const originalText = button.innerText;
            button.innerText = 'Добавлено!';
            button.style.background = '#2ecc71';

            // Пульсация счетчика
            cartCount.style.transform = 'scale(1.5)';
            
            setTimeout(() => {
                button.innerText = originalText;
                button.style.background = '#2d3436';
                cartCount.style.transform = 'scale(1)';
            }, 500);
        });
    });

    // 2. Анимация появления элементов при скролле
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animatedItems = document.querySelectorAll('.box, .about-wrapper');
    animatedItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(50px)';
        item.style.transition = 'all 0.8s ease-out';
        observer.observe(item);
    });

});