// DTO для запроса входа (аналог Java LoginRequest)
class LoginRequest {
    constructor(email, password) {
        this.email = email;
        this.password = password;
    }

    // Валидация запроса
    validate() {
        if (!this.email || this.email.trim() === '') {
            throw new Error('Email обязателен');
        }
        if (!this.password || this.password.trim() === '') {
            throw new Error('Пароль обязателен');
        }
        if (!this.isValidEmail(this.email)) {
            throw new Error('Некорректный email адрес');
        }
        return true;
    }

    // Проверка валидности email
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Создание из JSON
    static fromJSON(json) {
        return new LoginRequest(json.email, json.password);
    }
}

module.exports = LoginRequest;
