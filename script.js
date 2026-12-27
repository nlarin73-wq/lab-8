// Игра «Угадай число»
// Используются только prompt, alert и confirm.

const MAX_ATTEMPTS = 5; // количество попыток

// Уровни сложности: максимальное число диапазона (минимум всегда 1)
// Во всех диапазонах число можно угадать за 5 попыток, если делить диапазон пополам.
const LEVELS = {
    1: { name: 'Лёгкий', max: 10 },
    2: { name: 'Средний', max: 20 },
    3: { name: 'Сложный', max: 30 }
};

// Выбор сложности. Возвращает max диапазона или null, если пользователь отменил/ввёл ошибку
function chooseLevel() {
    const answer = prompt(
        'Выберите сложность:\n' +
        '1 - Лёгкий (число от 1 до 10)\n' +
        '2 - Средний (число от 1 до 20)\n' +
        '3 - Сложный (число от 1 до 30)',
        '1'
    );

    if (answer === null) {
        return null; // нажата «Отмена»
    }

    const level = LEVELS[answer.trim()];
    if (!level) {
        alert('Ошибка: нужно ввести 1, 2 или 3.');
        return null;
    }
    return level.max;
}

// Проверка введённого значения. Возвращает число или null, если ввод некорректный
function parseGuess(text, max) {
    const value = text.trim();

    // пустая строка или не целое число
    if (value === '' || !/^-?\d+$/.test(value)) {
        alert('Ошибка: "' + text + '" - это не целое число.');
        return null;
    }

    const number = Number(value);
    if (number < 1 || number > max) {
        alert('Ошибка: число должно быть от 1 до ' + max + '.');
        return null;
    }
    return number;
}

// Одна партия игры
function playGame() {
    const max = chooseLevel();
    if (max === null) {
        return askNewGame('Не удалось выбрать сложность.');
    }

    // компьютер загадывает число от 1 до max
    const secret = Math.floor(Math.random() * max) + 1;

    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        const answer = prompt(
            'Я загадал число от 1 до ' + max + '.\n' +
            'Попытка ' + attempt + ' из ' + MAX_ATTEMPTS + '. Ваш вариант?'
        );

        // пользователь нажал «Отмена»
        if (answer === null) {
            alert('Ввод отменён.');
            return askNewGame('Игра прервана.');
        }

        const guess = parseGuess(answer, max);
        if (guess === null) {
            return askNewGame('Игра прервана из-за ошибки ввода.');
        }

        if (guess === secret) {
            alert('🎉 Победа! Вы угадали число ' + secret + ' с попытки ' + attempt + '.');
            return askNewGame('Игра окончена.');
        }

        const left = MAX_ATTEMPTS - attempt;
        const hint = guess < secret ? 'Загаданное число БОЛЬШЕ ' + guess : 'Загаданное число МЕНЬШЕ ' + guess;

        if (left > 0) {
            alert(hint + '.\nОсталось попыток: ' + left + '.');
        }
    }

    // попытки закончились
    alert('😔 Попытки закончились. Я загадал число ' + secret + '.');
    askNewGame('Игра окончена.');
}

// Предложение сыграть ещё раз
function askNewGame(message) {
    if (confirm(message + '\nСыграть ещё раз?')) {
        playGame();
    } else {
        alert('Спасибо за игру! До встречи 👋');
    }
}

// Запуск игры по кнопке
document.getElementById('start-btn').addEventListener('click', playGame);
