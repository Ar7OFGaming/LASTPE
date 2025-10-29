# 🧪 Тестирование авторизации

## 🎯 Что исправлено

### ✅ Реальная авторизация по activation_code
- Убрал мок-данные `employee@example.com`
- Реализован реальный запрос к базе данных
- Поиск пользователя по `activation_code` в таблице `users`
- Обновление статуса с `invited` на `active` при первом входе

### ✅ Улучшенная обработка ошибок
- Правильные сообщения об ошибках на русском языке
- Обработка случая, когда пользователь не найден
- Логирование всех операций для отладки

### ✅ Тестовые данные
- Созданы 3 тестовых пользователя с разными кодами активации
- Каждый пользователь имеет профиль в системе

## 🚀 Как запустить

### 1. Быстрый запуск
```bash
start-real.bat
```

### 2. Ручной запуск
```bash
# Установка зависимостей
npm install

# Настройка окружения
setup-env.bat

# Настройка базы данных
psql -h localhost -U postgres -d evalyze -f setup-job-roles.sql
psql -h localhost -U postgres -d evalyze -f fix-profiles-schema.sql
psql -h localhost -U postgres -d evalyze -f insert-test-data.sql

# Запуск сервера
npm start
```

## 🧪 Тестирование

### 1. Тестовые коды активации
- **TEST123** → test@example.com (Test User)
- **EMP456** → employee@company.com (Employee User)
- **DEV789** → developer@company.com (Developer User)

### 2. Автоматическое тестирование
```bash
node test-auth.js
```

### 3. Ручное тестирование через Postman/curl
```bash
# Успешная авторизация
curl -X POST http://localhost:8052/api/auth/login-by-code \
  -H "Content-Type: application/json" \
  -d '{"activationCode": "TEST123"}'

# Неверный код
curl -X POST http://localhost:8052/api/auth/login-by-code \
  -H "Content-Type: application/json" \
  -d '{"activationCode": "INVALID123"}'
```

## 📊 Структура ответа

### Успешная авторизация
```json
{
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440004",
    "email": "test@example.com",
    "fullName": "Test User",
    "role": "EMPLOYEE",
    "status": "active",
    "activationCode": "TEST123"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Успешный вход в систему"
}
```

### Ошибка авторизации
```json
{
  "error": "Неверный код активации"
}
```

## 🔍 Отладка

### Логи сервера
Сервер выводит подробные логи:
- `🔍 Searching for activation code: TEST123`
- `📊 Supabase response: { user: {...}, error: null }`
- `✅ User found: { id: ..., email: ..., status: ... }`

### Проверка базы данных
```sql
-- Проверить пользователей
SELECT id, email, full_name, activation_code, status FROM users;

-- Проверить профили
SELECT user_id, gmail FROM profiles;
```

## 🎯 Что работает

1. **Авторизация по activation_code** ✅
2. **Поиск пользователя в базе данных** ✅
3. **Обновление статуса при первом входе** ✅
4. **Генерация JWT токена** ✅
5. **Обработка ошибок** ✅
6. **Логирование для отладки** ✅

## 🚨 Возможные проблемы

1. **База данных не настроена** → Запустите SQL скрипты
2. **Supabase не подключен** → Проверьте .env файл
3. **Пользователь не найден** → Проверьте activation_code в базе
4. **Ошибка подключения** → Проверьте настройки PostgreSQL

## 📞 Поддержка

Если что-то не работает:
1. Проверьте логи сервера
2. Убедитесь, что база данных настроена
3. Проверьте, что тестовые данные вставлены
4. Запустите `test-auth.js` для диагностики
