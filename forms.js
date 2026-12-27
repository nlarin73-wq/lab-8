// ЛР 7. Валидация данных на стороне клиента
(function () {
    'use strict';

    // =====================================================
    // Форма 1 «Заказ обратного звонка»: проверка делает браузер (атрибуты HTML5).
    // Здесь только реакция на успешную отправку и счётчик символов (п. 5).
    // =====================================================
    const callbackForm = document.getElementById('callback-form');
    const comment = document.getElementById('cb-comment');
    const counter = document.getElementById('cb-counter');

    // Элемент 2 (п. 5): счётчик символов — считает остаток и меняет цвет через style
    function updateCounter() {
        const left = comment.maxLength - comment.value.length;
        counter.textContent = 'Осталось символов: ' + left;
        if (left <= 20) {
            counter.style.color = '#e03131';
            counter.style.fontWeight = 'bold';
        } else {
            counter.style.color = '#666666';
            counter.style.fontWeight = 'normal';
        }
    }
    comment.addEventListener('input', updateCounter);

    // submit срабатывает только если браузер признал все поля корректными
    callbackForm.addEventListener('submit', function (event) {
        event.preventDefault();
        alert('Спасибо, ' + callbackForm.elements.name.value.trim() +
              '! Мы перезвоним вам по номеру ' + callbackForm.elements.phone.value.trim() +
              ' в ' + callbackForm.elements.time.value + '.');
        callbackForm.reset();
        updateCounter();
    });

    // =====================================================
    // Форма 2 «Подписка на рассылку»: валидация на чистом JS
    // =====================================================
    const form = document.getElementById('subscribe-form');
    const resultBox = document.getElementById('subscribe-result');

    // Для каждого поля своя функция: возвращает текст ошибки или '' если всё верно
    const validators = {
        name: function (value) {
            const v = value.trim();
            if (v === '') return 'Введите имя.';
            if (v.length < 2) return 'Имя должно содержать минимум 2 символа.';
            if (v.length > 40) return 'Имя не должно быть длиннее 40 символов.';
            if (!/^[A-Za-zА-Яа-яЁё\s-]+$/.test(v)) return 'Имя может содержать только буквы, пробел и дефис.';
            return '';
        },
        email: function (value) {
            const v = value.trim();
            if (v === '') return 'Введите email.';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Введите email в формате name@example.com.';
            return '';
        },
        age: function (value) {
            const v = value.trim();
            if (v === '') return 'Введите возраст числом.';
            if (!/^\d+$/.test(v)) return 'Возраст должен быть целым положительным числом.';
            const n = Number(v);
            if (n < 14 || n > 100) return 'Возраст должен быть от 14 до 100 лет.';
            return '';
        },
        topic: function (value) {
            return value === '' ? 'Выберите тему рассылки.' : '';
        },
        agree: function (checked) {
            return checked ? '' : 'Нужно согласие на получение писем.';
        }
    };

    function getValue(field) {
        return field.type === 'checkbox' ? field.checked : field.value;
    }

    // Проверяет одно поле и показывает/убирает сообщение об ошибке
    function validateField(field) {
        const message = validators[field.name](getValue(field));
        const wrapper = field.closest('.field');
        wrapper.querySelector('.field__error').textContent = message;
        wrapper.classList.toggle('field--invalid', message !== '');
        wrapper.classList.toggle('field--valid', message === '');
        return message === '';
    }

    function getFields() {
        return Array.from(form.elements).filter(function (el) {
            return el.name && validators[el.name];
        });
    }

    // Живая проверка: после ухода из поля и при изменении
    getFields().forEach(function (field) {
        const eventName = (field.tagName === 'SELECT' || field.type === 'checkbox') ? 'change' : 'blur';
        field.addEventListener(eventName, function () { validateField(field); });
        field.addEventListener('input', function () {
            if (field.closest('.field').classList.contains('field--invalid')) validateField(field);
        });
    });

    // Выводит считанные данные под формой
    function showResult(data) {
        resultBox.innerHTML = '';

        const title = document.createElement('h3');
        title.className = 'result__title';
        title.textContent = 'Вы подписаны! Введённые данные:';

        const list = document.createElement('dl');
        list.className = 'result__list';
        const rows = [
            ['Имя', data.name],
            ['Email', data.email],
            ['Возраст', data.age],
            ['Тема', data.topic]
        ];
        rows.forEach(function (row) {
            const dt = document.createElement('dt');
            dt.textContent = row[0] + ':';
            const dd = document.createElement('dd');
            dd.textContent = row[1];
            list.appendChild(dt);
            list.appendChild(dd);
        });

        resultBox.appendChild(title);
        resultBox.appendChild(list);
        resultBox.hidden = false;
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        // проверяем все поля (не останавливаемся на первой ошибке)
        let allValid = true;
        let firstInvalid = null;
        getFields().forEach(function (field) {
            if (!validateField(field)) {
                allValid = false;
                if (!firstInvalid) firstInvalid = field;
            }
        });

        if (!allValid) {
            resultBox.hidden = true;
            firstInvalid.focus();
            return;
        }

        // считываем данные и выводим на страницу
        showResult({
            name: form.elements.name.value.trim(),
            email: form.elements.email.value.trim(),
            age: form.elements.age.value.trim(),
            topic: form.elements.topic.value
        });

        form.reset();
        getFields().forEach(function (field) {
            const wrapper = field.closest('.field');
            wrapper.classList.remove('field--valid', 'field--invalid');
            wrapper.querySelector('.field__error').textContent = '';
        });
    });

    // =====================================================
    // Элемент 1 (п. 5): заголовок «Угадай число» меняет цвет по клику
    // =====================================================
    const title = document.getElementById('main-title');
    const colors = ['#e03131', '#2f9e44', '#1971c2', '#f08c00', '#9c36b5', '#333333'];
    let colorIndex = 0;

    title.addEventListener('click', function () {
        title.style.color = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
    });
})();
