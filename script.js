// Мобильное меню (бургер)
const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Валидация формы обратной связи (проверка имени, email на наличие @ и сообщения)
const feedbackForm = document.getElementById('feedbackForm');
const formStatus = document.getElementById('formStatus');

if (feedbackForm) {
    feedbackForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = document.getElementById('userName').value.trim();
        const email = document.getElementById('userEmail').value.trim();
        const message = document.getElementById('userMessage').value.trim();

        if (name.length < 2) {
            formStatus.style.color = '#ff6b6b';
            formStatus.textContent = 'Ошибка: введите корректное имя (не менее 2 символов).';
            return;
        }

        if (!email.includes('@') || email.indexOf('@') === 0 || email.indexOf('@') === email.length - 1) {
            formStatus.style.color = '#ff6b6b';
            formStatus.textContent = 'Ошибка: введите корректный адрес электронной почты, содержащий символ @.';
            return;
        }

        if (message.length < 5) {
            formStatus.style.color = '#ff6b6b';
            formStatus.textContent = 'Ошибка: напишите сообщение подробнее.';
            return;
        }

        formStatus.style.color = '#1ed760';
        formStatus.textContent = 'Спасибо, ' + name + '! Ваша заявка успешно прошла проверку и отправлена.';
        feedbackForm.reset();
    });
}
