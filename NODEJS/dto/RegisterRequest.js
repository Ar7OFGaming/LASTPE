// DTO для запроса регистрации (аналог Java RegisterRequest)
class RegisterRequest {
    constructor(email, password, fullName, companyName, role = 'COMPANY') {
        this.email = email;
        this.password = password;
        this.fullName = fullName;
        this.companyName = companyName;
        this.role = role;
    }

    // Валидация запроса
    validate() {
        if (!this.email || this.email.trim() === '') {
            throw new Error('Email обязателен');
        }
        if (!this.password || this.password.trim() === '') {
            throw new Error('Пароль обязателен');
        }
        if (!this.fullName || this.fullName.trim() === '') {
            throw new Error('Имя обязательно');
        }
        if (!this.isValidEmail(this.email)) {
            throw new Error('Некорректный email адрес');
        }
        if (this.password.length < 6) {
            throw new Error('Пароль должен содержать минимум 6 символов');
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
        return new RegisterRequest(
            json.email, 
            json.password, 
            json.fullName, 
            json.companyName, 
            json.role || 'COMPANY'
        );
    }
}

module.exports = RegisterRequest;
