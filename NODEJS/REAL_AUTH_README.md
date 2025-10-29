# 🔐 Реальная авторизация через Supabase

## 🎯 Что реализовано

### ✅ Подключение к реальной базе данных Supabase
- URL: `https://fqyklholxklhwydksazc.supabase.co`
- Реальная схема таблицы `users` с полями:
  - `id` (uuid, primary key)
  - `email` (text, unique)
  - `full_name` (text)
  - `activation_code` (text, unique)
  - `status` (text, default 'invited')
  - `created_at` (timestamp)
  - `last_updated` (timestamp)
  - `"Role"` (uuid, foreign key to job_roles)

### ✅ Реальная авторизация по activation_code
- Поиск пользователя в таблице `users` по `activation_code`
- Обновление статуса с `invited` на `active` при первом входе
- Генерация JWT токена для авторизованного пользователя
- Правильная обработка ошибок на русском языке

### ✅ Тестовые данные
- 3 тестовых пользователя с разными кодами активации
- Данные вставлены в реальную базу Supabase

## 🚀 Быстрый запуск

### 1. Автоматический запуск
```bash
start-real-auth.bat
```

### 2. Ручной запуск
```bash
# Установка зависимостей
npm install

# Настройка окружения
setup-env.bat

# Вставка тестовых данных в Supabase
psql "postgresql://postgres.fqyklholxklhwydksazc:2455767877_start@aws-1-us-east-1.pooler.supabase.com:6543/postgres" -f insert-real-test-data.sql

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

### 3. Ручное тестирование через curl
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
-- Подключение к Supabase
psql "postgresql://postgres.fqyklholxklhwydksazc:2455767877_start@aws-1-us-east-1.pooler.supabase.com:6543/postgres"

-- Проверить пользователей
SELECT id, email, full_name, activation_code, status FROM users;

-- Проверить профили
SELECT user_id, gmail FROM profiles;
```

## 🎯 Что работает

1. **Реальное подключение к Supabase** ✅
2. **Авторизация по activation_code** ✅
3. **Поиск пользователя в базе данных** ✅
4. **Обновление статуса при первом входе** ✅
5. **Генерация JWT токена** ✅
6. **Обработка ошибок** ✅
7. **Логирование для отладки** ✅

## 🚨 Возможные проблемы

1. **База данных недоступна** → Проверьте подключение к Supabase
2. **Тестовые данные не вставлены** → Запустите `insert-real-test-data.sql`
3. **Пользователь не найден** → Проверьте activation_code в базе
4. **Ошибка подключения** → Проверьте настройки Supabase

## 📞 Поддержка

Если что-то не работает:
1. Проверьте логи сервера
2. Убедитесь, что тестовые данные вставлены в Supabase
3. Проверьте подключение к базе данных
4. Запустите `test-auth.js` для диагностики

## 🔧 Конфигурация

### Переменные окружения (.env)
```
SUPABASE_URL=https://fqyklholxklhwydksazc.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
JWT_SECRET=your_jwt_secret_key_here
```

### Схема базы данных
- Таблица `users` с полями согласно схеме Supabase
- Уникальные индексы на `email` и `activation_code`
- Внешний ключ `"Role"` на таблицу `job_roles`
