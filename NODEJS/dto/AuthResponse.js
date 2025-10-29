// DTO для ответов авторизации (аналог Java AuthResponse)
class AuthResponse {
    constructor(token, email, role, fullName, companyName, message) {
        this.token = token;
        this.email = email;
        this.role = role;
        this.fullName = fullName;
        this.companyName = companyName;
        this.message = message;
    }

    // Статический метод для создания успешного ответа
    static success(token, email, role, fullName, companyName, message) {
        return new AuthResponse(token, email, role, fullName, companyName, message);
    }

    // Статический метод для создания ответа с ошибкой
    static error(message) {
        return new AuthResponse(null, null, null, null, null, message);
    }

    // Проверка, является ли ответ успешным
    isSuccess() {
        return this.token !== null && this.message !== null;
    }

    // Преобразование в JSON для ответа
    toJSON() {
        return {
            token: this.token,
            email: this.email,
            role: this.role,
            fullName: this.fullName,
            companyName: this.companyName,
            message: this.message
        };
    }
}

module.exports = AuthResponse;
