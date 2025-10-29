// AuthService - аналог Java AuthService
const AuthResponse = require('../dto/AuthResponse');
const ActivationCodeLoginRequest = require('../dto/ActivationCodeLoginRequest');
const CreateEmployeeRequest = require('../dto/CreateEmployeeRequest');
const LoginRequest = require('../dto/LoginRequest');
const RegisterRequest = require('../dto/RegisterRequest');
const { generateToken } = require('../config/jwt');
// const { supabase } = require('../config/supabase'); // Удалено - используем только репозитории
const bcrypt = require('bcryptjs');

class AuthService {
    constructor() {
        this.userRepository = require('../repositories/UserRepository');
        this.companyRepository = require('../repositories/CompanyRepository');
    }

    /**
     * Регистрация ТОЛЬКО для компаний (аналог Java AuthService.register)
     */
    async register(request) {
        console.log('Регистрация пользователя:', request.email, 'с ролью:', request.role);
        console.log('Данные запроса: email=', request.email, ', fullName=', request.fullName, ', companyName=', request.companyName);
        
        try {
            // Валидация запроса
            request.validate();

            // ТОЛЬКО компании могут регистрироваться
            if (request.role !== 'COMPANY') {
                console.log('Ошибка регистрации: Только компании могут регистрироваться');
                return AuthResponse.error('Только компании могут регистрироваться. Сотрудники должны использовать код активации.');
            }

            // Проверяем, что email не занят
            const existingUser = await this.userRepository.findByEmail(request.email);
            if (existingUser) {
                console.log('Ошибка регистрации: Email уже существует -', request.email);
                return AuthResponse.error('Email уже существует');
            }

            // Создаем компанию
            let companyName = request.companyName;
            if (!companyName || companyName.trim() === '') {
                companyName = request.fullName + ' Company';
            }

            const company = await this.companyRepository.save({
                name: companyName
            });
            console.log('Создана компания:', company.name);

            // Создаем пользователя-компанию
            const user = {
                email: request.email,
                full_name: request.fullName,
                role: 'COMPANY',
                company_id: company.id,
                password: await bcrypt.hash(request.password, 10),
                activation_code: this.generateActivationCode(),
                status: 'company'
            };

            console.log('Сохранение пользователя в Supabase:', user.email);
            const savedUser = await this.userRepository.save(user);
            console.log('Пользователь успешно сохранен:', savedUser.email);

            const token = generateToken(user.email, user.role);

            return AuthResponse.success(
                token, 
                user.email, 
                user.role, 
                user.full_name, 
                company.name, 
                'Регистрация успешна'
            );
        } catch (error) {
            console.log('Ошибка регистрации:', error.message);
            console.error(error);
            return AuthResponse.error('Ошибка регистрации: ' + error.message);
        }
    }

    /**
     * Вход пользователя (аналог Java AuthService.login)
     */
    async login(request) {
        console.log('Попытка входа для email:', request.email);
        
        try {
            // Валидация запроса
            request.validate();

            const user = await this.userRepository.findByEmail(request.email);
            
            if (!user) {
                console.log('Пользователь не найден:', request.email);
                return AuthResponse.error('Пользователь не найден');
            }

            console.log('Пользователь найден:', user.email, ', роль:', user.role);

            // Проверяем пароль для компаний
            if (user.role === 'COMPANY') {
                if (!user.password || user.password === '') {
                    console.log('У компании не установлен пароль');
                    return AuthResponse.error('Неверные учетные данные');
                }

                // Проверяем пароль
                const isPasswordValid = await bcrypt.compare(request.password, user.password);
                if (!isPasswordValid) {
                    console.log('Неверный пароль для компании:', user.email);
                    return AuthResponse.error('Неверные учетные данные');
                }

                console.log('Пароль успешно проверен');
            } else {
                // Сотрудники должны входить по activation_code
                console.log('Сотрудник пытается войти с паролем - должен использовать код активации');
                return AuthResponse.error('Сотрудники должны использовать код активации для входа');
            }

            const token = generateToken(user.email, user.role);

            console.log('Вход успешен для:', user.email);
            return AuthResponse.success(
                token, 
                user.email, 
                user.role, 
                user.full_name, 
                user.company_name, 
                'Вход успешен'
            );
        } catch (error) {
            console.log('Ошибка входа:', error.message);
            console.error(error);
            return AuthResponse.error('Ошибка входа: ' + error.message);
        }
    }

    /**
     * Получение текущего пользователя (аналог Java AuthService.getCurrentUser)
     */
    async getCurrentUser(email) {
        return await this.userRepository.findByEmail(email);
    }

    /**
     * Создание сотрудника компанией с генерацией activation_code (аналог Java AuthService.createEmployee)
     */
    async createEmployee(request, companyEmail) {
        console.log('Создание сотрудника:', request.email, 'для компании:', companyEmail);
        
        try {
            // Валидация запроса
            request.validate();

            // Находим компанию
            const companyUser = await this.userRepository.findByEmail(companyEmail);
            if (!companyUser) {
                throw new Error('Компания не найдена');
            }

            if (companyUser.role !== 'COMPANY') {
                return AuthResponse.error('Только компании могут создавать сотрудников');
            }

            // Проверяем, что email сотрудника не занят
            const existingEmployee = await this.userRepository.findByEmail(request.email);
            if (existingEmployee) {
                return AuthResponse.error('Email уже существует');
            }

            // Создаем сотрудника
            const employee = {
                email: request.email,
                full_name: request.fullName,
                telegram_chat_id: request.telegramChatId,
                role: 'EMPLOYEE',
                company_id: companyUser.company_id,
                activation_code: this.generateActivationCode(),
                status: 'invited'
            };

            console.log('Сохранение сотрудника в Supabase:', employee.email);
            const savedEmployee = await this.userRepository.save(employee);
            console.log('Сотрудник успешно сохранен с activation_code:', savedEmployee.activation_code);

            return AuthResponse.success(
                null, 
                savedEmployee.email, 
                savedEmployee.role, 
                savedEmployee.full_name, 
                savedEmployee.activation_code, 
                'Сотрудник создан успешно. Код активации: ' + savedEmployee.activation_code
            );
        } catch (error) {
            console.log('Ошибка создания сотрудника:', error.message);
            console.error(error);
            return AuthResponse.error('Ошибка создания сотрудника: ' + error.message);
        }
    }

    /**
     * Вход сотрудника по activation_code (аналог Java AuthService.loginByActivationCode)
     */
    async loginByActivationCode(request) {
        console.log('Вход по коду активации:', request.activationCode);
        
        try {
            // Валидация запроса
            request.validate();

            // Прямой запрос к Supabase
            // const { supabase } = require('../config/supabase'); // Удалено - используем только репозитории
            
            console.log('🔍 Поиск пользователя по коду активации:', request.activationCode);
            
            const { data: user, error } = await supabase
                .from('users')
                .select('id, email, full_name, activation_code, status, created_at, last_updated, "Role"')
                .eq('activation_code', request.activationCode)
                .single();

            console.log('📊 Supabase response:', { user, error });

            if (error) {
                console.error('❌ Supabase error:', error);
                if (error.code === 'PGRST116') {
                    return AuthResponse.error('Неверный код активации');
                }
                return AuthResponse.error('Ошибка поиска пользователя: ' + error.message);
            }

            if (!user) {
                console.log('❌ Пользователь не найден с кодом активации:', request.activationCode);
                return AuthResponse.error('Неверный код активации');
            }

            console.log('✅ Пользователь найден:', {
                id: user.id,
                email: user.email,
                fullName: user.full_name,
                status: user.status
            });

            // Обновляем статус на "active" при первом входе
            if (user.status === 'invited') {
                const { error: updateError } = await supabase
                    .from('users')
                    .update({ status: 'active' })
                    .eq('activation_code', request.activationCode);

                if (updateError) {
                    console.error('Ошибка обновления статуса:', updateError);
                } else {
                    user.status = 'active';
                    console.log('✅ Статус пользователя обновлен на active');
                }
            }

            // Генерируем JWT токен
            const token = generateToken(user.email, user.role || 'EMPLOYEE');

            return AuthResponse.success(
                token, 
                user.email, 
                user.role || 'EMPLOYEE', 
                user.full_name, 
                null, // company_name
                'Вход успешен'
            );
        } catch (error) {
            console.log('Ошибка входа по коду активации:', error.message);
            console.error(error);
            return AuthResponse.error('Ошибка входа: ' + error.message);
        }
    }

    /**
     * Генерация уникального кода активации
     */
    generateActivationCode() {
        return 'EMP-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }
}

module.exports = new AuthService();