# 🔐 Авторизация в стиле Java

## 🎯 Что реализовано

Авторизация в JavaScript полностью соответствует Java версии с теми же API endpoints, структурой данных и логикой.

### ✅ DTO классы (аналог Java DTO)
- **AuthResponse** - ответы авторизации с полями: token, email, role, fullName, companyName, message
- **ActivationCodeLoginRequest** - запрос входа по коду активации
- **CreateEmployeeRequest** - запрос создания сотрудника
- **LoginRequest** - запрос входа с паролем
- **RegisterRequest** - запрос регистрации

### ✅ JWT утилиты (аналог Java JwtUtil)
- `generateToken(email, role)` - генерация токена с subject и claims
- `getEmailFromToken(token)` - получение email из токена
- `getRoleFromToken(token)` - получение роли из токена
- `validateToken(token)` - проверка валидности токена
- `isTokenExpired(token)` - проверка истечения токена
- `authenticateToken` - middleware для проверки токена

### ✅ AuthService (аналог Java AuthService)
- `register(request)` - регистрация только для компаний
- `login(request)` - вход компаний с паролем
- `createEmployee(request, companyEmail)` - создание сотрудника компанией
- `loginByActivationCode(request)` - вход сотрудника по коду активации
- `getCurrentUser(email)` - получение текущего пользователя

### ✅ AuthController (аналог Java AuthController)
- `POST /api/auth/register` - регистрация компании
- `POST /api/auth/login` - вход компании
- `GET /api/auth/me` - получение текущего пользователя (защищенный)
- `POST /api/auth/create-employee` - создание сотрудника (защищенный)
- `POST /api/auth/login-by-code` - вход по коду активации

## 🚀 Как запустить

### 1. Установка зависимостей
```bash
npm install
```

### 2. Настройка окружения
```bash
setup-env.bat
```

### 3. Запуск сервера
```bash
npm start
```

### 4. Тестирование
```bash
node test-java-style-auth.js
```

## 🧪 Тестирование

### 1. Автоматическое тестирование
```bash
node test-java-style-auth.js
```

### 2. Ручное тестирование через curl

#### Регистрация компании
```bash
curl -X POST http://localhost:8052/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "company@test.com",
    "password": "password123",
    "fullName": "Test Company",
    "companyName": "Test Company Ltd",
    "role": "COMPANY"
  }'
```

#### Вход компании
```bash
curl -X POST http://localhost:8052/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "company@test.com",
    "password": "password123"
  }'
```

#### Создание сотрудника (требует токен)
```bash
curl -X POST http://localhost:8052/api/auth/create-employee \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "fullName": "Test Employee",
    "email": "employee@test.com",
    "telegramChatId": "123456789"
  }'
```

#### Вход сотрудника по коду активации
```bash
curl -X POST http://localhost:8052/api/auth/login-by-code \
  -H "Content-Type: application/json" \
  -d '{
    "activationCode": "EMP-1234567890-abc123"
  }'
```

## 📊 Структура ответов

### Успешная авторизация
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "email": "user@example.com",
  "role": "COMPANY",
  "fullName": "User Name",
  "companyName": "Company Name",
  "message": "Успешная операция"
}
```

### Ошибка авторизации
```json
{
  "token": null,
  "email": null,
  "role": null,
  "fullName": null,
  "companyName": null,
  "message": "Ошибка: описание ошибки"
}
```

## 🔍 Отличия от Java версии

### 1. Структура проекта
- **Java**: Spring Boot с аннотациями
- **JavaScript**: Express.js с классами и модулями

### 2. Валидация
- **Java**: `@Valid` аннотации
- **JavaScript**: Ручная валидация в DTO классах

### 3. Dependency Injection
- **Java**: `@Autowired` аннотации
- **JavaScript**: Прямые require() вызовы

### 4. Обработка ошибок
- **Java**: ResponseEntity с HTTP статусами
- **JavaScript**: res.status().json() с теми же статусами

## 🎯 Преимущества

1. **Полная совместимость** с Java API
2. **Одинаковая структура** запросов и ответов
3. **Те же HTTP статусы** и коды ошибок
4. **Аналогичная логика** авторизации
5. **Легкая миграция** между Java и JavaScript версиями

## 🚨 Возможные проблемы

1. **База данных не настроена** → Проверьте подключение к Supabase
2. **Зависимости не установлены** → Запустите `npm install`
3. **Токен недействителен** → Проверьте JWT_SECRET в .env
4. **Пользователь не найден** → Проверьте данные в базе

## 📞 Поддержка

Если что-то не работает:
1. Проверьте логи сервера
2. Убедитесь, что все зависимости установлены
3. Проверьте настройки базы данных
4. Запустите тестовый скрипт для диагностики
