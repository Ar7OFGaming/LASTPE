// DTO для запроса создания сотрудника (аналог Java CreateEmployeeRequest)
class CreateEmployeeRequest {
    constructor(fullName, email, telegramChatId = null) {
        this.fullName = fullName;
        this.email = email;
        this.telegramChatId = telegramChatId;
    }

    // Валидация запроса
    validate() {
        if (!this.fullName || this.fullName.trim() === '') {
            throw new Error('Имя сотрудника обязательно');
        }
        if (!this.email || this.email.trim() === '') {
            throw new Error('Email сотрудника обязателен');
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
        return new CreateEmployeeRequest(json.fullName, json.email, json.telegramChatId);
    }
}

module.exports = CreateEmployeeRequest;
