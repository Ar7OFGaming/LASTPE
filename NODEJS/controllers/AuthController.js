// AuthController - аналог Java AuthController
const AuthService = require('../services/AuthService');
const AuthResponse = require('../dto/AuthResponse');
const ActivationCodeLoginRequest = require('../dto/ActivationCodeLoginRequest');
const CreateEmployeeRequest = require('../dto/CreateEmployeeRequest');
const LoginRequest = require('../dto/LoginRequest');
const RegisterRequest = require('../dto/RegisterRequest');
const { authenticateToken } = require('../config/jwt');

class AuthController {
    /**
     * Регистрация (аналог Java AuthController.register)
     */
    async register(req, res) {
        try {
            const request = RegisterRequest.fromJSON(req.body);
            const response = await AuthService.register(request);
            
            if (response.isSuccess()) {
                return res.status(200).json(response.toJSON());
            } else {
                return res.status(400).json(response.toJSON());
            }
        } catch (error) {
            return res.status(400).json(AuthResponse.error('Ошибка регистрации: ' + error.message).toJSON());
        }
    }

    /**
     * Вход (аналог Java AuthController.login)
     */
    async login(req, res) {
        try {
            const request = LoginRequest.fromJSON(req.body);
            const response = await AuthService.login(request);
            
            if (response.isSuccess()) {
                return res.status(200).json(response.toJSON());
            } else {
                return res.status(400).json(response.toJSON());
            }
        } catch (error) {
            return res.status(400).json(AuthResponse.error('Ошибка входа: ' + error.message).toJSON());
        }
    }

    /**
     * Получение текущего пользователя (аналог Java AuthController.getCurrentUser)
     */
    async getCurrentUser(req, res) {
        try {
            const email = req.user.email; // Из middleware authenticateToken
            const user = await AuthService.getCurrentUser(email);
            
            if (user) {
                return res.status(200).json(user);
            } else {
                return res.status(404).json({ error: 'Пользователь не найден' });
            }
        } catch (error) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }
    }

    /**
     * Создание сотрудника компанией (аналог Java AuthController.createEmployee)
     * Требует аутентификации компании
     */
    async createEmployee(req, res) {
        try {
            const request = CreateEmployeeRequest.fromJSON(req.body);
            const companyEmail = req.user.email; // Из middleware authenticateToken
            const response = await AuthService.createEmployee(request, companyEmail);
            
            if (response.message && response.message.includes('successfully')) {
                return res.status(200).json(response.toJSON());
            } else {
                return res.status(400).json(response.toJSON());
            }
        } catch (error) {
            return res.status(400).json(
                AuthResponse.error('Ошибка создания сотрудника: ' + error.message).toJSON()
            );
        }
    }

    /**
     * Вход сотрудника по activation_code (аналог Java AuthController.loginByActivationCode)
     * Не требует аутентификации
     */
    async loginByActivationCode(req, res) {
        try {
            const { activationCode } = req.body;
            
            if (!activationCode) {
                return res.status(400).json({
                    error: 'Код активации обязателен'
                });
            }

      // Прямое подключение к PostgreSQL
      const { findUserByActivationCode, updateUserStatus } = require('../config/postgres');
      
      console.log('🔍 Поиск пользователя по коду активации:', activationCode);
      
      const { user, error } = await findUserByActivationCode(activationCode);

      console.log('📊 PostgreSQL response:', { user, error });

      if (error) {
        console.error('❌ PostgreSQL error:', error);
        return res.status(401).json({
          error: 'Неверный код активации'
        });
      }

      if (!user) {
        console.log('❌ Пользователь не найден с кодом активации:', activationCode);
        return res.status(401).json({
          error: 'Неверный код активации'
        });
      }

      console.log('✅ Пользователь найден:', {
        id: user.id,
        email: user.email,
        fullName: user.full_name,
        status: user.status
      });

      // Обновляем статус на "active" при первом входе
      if (user.status === 'invited') {
        const { error: updateError } = await updateUserStatus(activationCode, 'active');

        if (updateError) {
          console.error('Ошибка обновления статуса:', updateError);
        } else {
          user.status = 'active';
          console.log('✅ Статус пользователя обновлен на active');
        }
      }

            // Генерируем JWT токен
            const { generateToken } = require('../config/jwt');
            const token = generateToken({
                userId: user.id,
                email: user.email,
                role: user.Role || 'EMPLOYEE'
            });

            return res.status(200).json({
                user: {
                    id: user.id,
                    email: user.email,
                    fullName: user.full_name,
                    role: user.role || 'EMPLOYEE',
                    status: user.status,
                    activationCode: user.activation_code
                },
                token: token,
                message: 'Успешный вход в систему'
            });

        } catch (error) {
            console.log('Ошибка входа по коду активации:', error.message);
            console.error(error);
            return res.status(500).json({
                error: 'Ошибка входа: ' + error.message
            });
        }
    }

    /**
     * Создание сотрудника (альтернативный метод для совместимости)
     */
    async createEmployeeProfile(req, res) {
        try {
            const { email, fullName, companyEmail, telegramChatId } = req.body;
            
            if (!email || !fullName) {
                return res.status(400).json({
                    error: 'Email и имя обязательны'
                });
            }

            const request = new CreateEmployeeRequest(fullName, email, telegramChatId);
            const response = await AuthService.createEmployee(request, companyEmail);
            
            if (response.message && response.message.includes('successfully')) {
                return res.status(201).json(response.toJSON());
            } else {
                return res.status(400).json(response.toJSON());
            }
        } catch (error) {
            return res.status(500).json({
                error: 'Ошибка создания сотрудника: ' + error.message
            });
        }
    }

    /**
     * Обновление пользователя (для совместимости)
     */
    async updateUser(req, res) {
        try {
            // Реализация обновления пользователя
            return res.status(200).json({ message: 'Пользователь обновлен' });
        } catch (error) {
            return res.status(500).json({ error: 'Ошибка обновления пользователя' });
        }
    }

    /**
     * Получение пользователя по email (для совместимости)
     */
    async getUserByEmail(req, res) {
        try {
            const { email } = req.params;
            const user = await AuthService.getCurrentUser(email);
            
            if (user) {
                return res.status(200).json(user);
            } else {
                return res.status(404).json({ error: 'Пользователь не найден' });
            }
        } catch (error) {
            return res.status(500).json({ error: 'Ошибка поиска пользователя' });
        }
    }

    /**
     * Обработка Google OAuth callback (для совместимости)
     */
    async handleGoogleCallback(req, res) {
        try {
            // Реализация Google OAuth
            return res.status(200).json({ message: 'Google OAuth обработан' });
        } catch (error) {
            return res.status(500).json({ error: 'Ошибка Google OAuth' });
        }
    }

    /**
     * Проверка кода активации (для совместимости)
     */
    async verifyActivationCode(req, res) {
        try {
            const { activationCode } = req.body;
            const request = new ActivationCodeLoginRequest(activationCode);
            const response = await AuthService.loginByActivationCode(request);
            
            if (response.isSuccess()) {
                return res.status(200).json(response.toJSON());
            } else {
                return res.status(400).json(response.toJSON());
            }
        } catch (error) {
            return res.status(500).json({ error: 'Ошибка проверки кода активации' });
        }
    }
}

module.exports = new AuthController();