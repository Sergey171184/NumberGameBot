'use strict'

// Основная функция игры
function createGame() {
    // Замыкание для хранения состояния игры
    let targetNumber = Math.floor(Math.random() * 100) + 1;
    let attemptsLeft = 10;
    let gameActive = true;

    console.log("Бот загадал число от 1 до 100. Попробуйте угадать!");

    // Рекурсивная функция для игры
    function playGame() {
        if (!gameActive) return;

        const userInput = prompt(
            attemptsLeft === 10
                ? "Угадай число от 1 до 100"
                : `Осталось попыток: ${attemptsLeft}. Введите число:`
        );

        // Если пользователь нажал "Отмена"
        if (userInput === null) {
            alert("Игра окончена. До свидания!");
            gameActive = false;
            return;
        }

        // Проверка, что введено число
        const userNumber = parseInt(userInput);
        if (isNaN(userNumber)) {
            alert("Введи число!");
            playGame(); // Рекурсивный вызов
            return;
        }

        // Уменьшаем количество попыток
        attemptsLeft--;

        // Проверка числа
        if (userNumber === targetNumber) {
            const playAgain = confirm("Поздравляю, Вы угадали!!! Хотели бы сыграть еще?");
            if (playAgain) {
                // Перезапуск игры
                targetNumber = Math.floor(Math.random() * 100) + 1;
                attemptsLeft = 10;
                console.log("Новая игра началась! Загадано новое число.");
                playGame();
            } else {
                alert("Спасибо за игру! До свидания!");
                gameActive = false;
            }
            return;
        }

        // Проверка оставшихся попыток
        if (attemptsLeft <= 0) {
            const playAgain = confirm("Попытки закончились, хотите сыграть еще?");
            if (playAgain) {
                // Перезапуск игры
                targetNumber = Math.floor(Math.random() * 100) + 1;
                attemptsLeft = 10;
                console.log("Новая игра началась! Загадано новое число.");
                playGame();
            } else {
                alert("Спасибо за игру! До свидания!");
                gameActive = false;
            }
            return;
        }

        // Подсказки для пользователя
        if (userNumber > targetNumber) {
            alert(`Загаданное число меньше, осталось попыток: ${attemptsLeft}`);
        } else {
            alert(`Загаданное число больше, осталось попыток: ${attemptsLeft}`);
        }

        // Рекурсивный вызов для следующей попытки
        playGame();
    }

    // Запуск игры
    return playGame;
}

// Запуск игры при загрузке страницы
window.onload = function () {
    const startGame = createGame();
    startGame();
};