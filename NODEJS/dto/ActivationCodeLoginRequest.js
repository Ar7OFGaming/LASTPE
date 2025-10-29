// DTO для запроса входа по коду активации (аналог Java ActivationCodeLoginRequest)
class ActivationCodeLoginRequest {
    constructor(activationCode) {
        this.activationCode = activationCode;
    }

    // Валидация запроса
    validate() {
        if (!this.activationCode || this.activationCode.trim() === '') {
            throw new Error('Код активации обязателен');
        }
        return true;
    }

    // Создание из JSON
    static fromJSON(json) {
        return new ActivationCodeLoginRequest(json.activationCode);
    }
}

module.exports = ActivationCodeLoginRequest;
