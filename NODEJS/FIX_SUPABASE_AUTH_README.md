# 🔧 Исправление ошибки "Invalid API key"

## 🚨 Проблема

Ошибка `Invalid API key` означает, что Supabase не может подключиться к базе данных из-за неправильного API ключа.

## 🎯 Быстрое исправление

### 1. Автоматическое исправление
```bash
fix-supabase-auth.bat
```

### 2. Ручное исправление

#### Шаг 1: Тестирование ключей
```bash
node get-supabase-keys.js
```

#### Шаг 2: Тестирование подключения
```bash
node test-supabase-connection.js
```

#### Шаг 3: Обновление .env файла
Замените содержимое `.env` файла:
```env
PORT=8052
NODE_ENV=development

SUPABASE_URL=https://fqyklholxklhwydksazc.supabase.co
SUPABASE_ANON_KEY=ВАШ_РЕАЛЬНЫЙ_КЛЮЧ_ЗДЕСЬ
SUPABASE_SERVICE_ROLE_KEY=placeholder-service-key

JWT_SECRET=your_jwt_secret_key_here_change_this_in_production
JWT_EXPIRES_IN=24h
```

#### Шаг 4: Вставка тестовых данных
```bash
psql "postgresql://postgres.fqyklholxklhwydksazc:2455767877_start@aws-1-us-east-1.pooler.supabase.com:6543/postgres" -f insert-real-test-data.sql
```

#### Шаг 5: Запуск сервера
```bash
npm start
```

## 🔍 Диагностика

### 1. Проверка логов сервера
При запуске сервера вы должны увидеть:
```
✅ Using real Supabase configuration
🔗 Supabase URL: https://fqyklholxklhwydksazc.supabase.co
✅ Supabase connection test successful
```

Если видите:
```
⚠️  Using mock Supabase configuration for testing
⚠️  Reason: Invalid Supabase configuration - using placeholder key
```
То проблема в API ключе.

### 2. Получение правильного API ключа

1. Зайдите в [Supabase Dashboard](https://supabase.com/dashboard)
2. Выберите ваш проект
3. Перейдите в **Settings** → **API**
4. Скопируйте **anon public** ключ
5. Обновите `SUPABASE_ANON_KEY` в `.env` файле

### 3. Проверка структуры базы данных

Убедитесь, что в Supabase есть таблица `users` с полями:
- `id` (uuid, primary key)
- `email` (text, unique)
- `full_name` (text)
- `activation_code` (text, unique)
- `status` (text, default 'invited')
- `created_at` (timestamp)
- `last_updated` (timestamp)
- `"Role"` (uuid, foreign key)

## 🧪 Тестирование

### 1. Тест подключения
```bash
node test-supabase-connection.js
```

### 2. Тест авторизации
```bash
node test-java-style-auth.js
```

### 3. Ручной тест через curl
```bash
curl -X POST http://localhost:8052/api/auth/login-by-code \
  -H "Content-Type: application/json" \
  -d '{"activationCode": "TEST123"}'
```

## 🚨 Возможные проблемы

### 1. "Invalid API key"
- **Причина**: Неправильный или placeholder API ключ
- **Решение**: Получите реальный ключ из Supabase Dashboard

### 2. "relation 'users' does not exist"
- **Причина**: Таблица users не создана в Supabase
- **Решение**: Создайте таблицу или запустите SQL скрипт

### 3. "connection refused"
- **Причина**: Supabase URL неправильный
- **Решение**: Проверьте SUPABASE_URL в .env файле

### 4. "JWT secret not defined"
- **Причина**: JWT_SECRET не установлен
- **Решение**: Добавьте JWT_SECRET в .env файл

## 📞 Поддержка

Если проблема не решается:

1. **Проверьте логи сервера** - они покажут точную причину ошибки
2. **Запустите диагностику** - `node test-supabase-connection.js`
3. **Проверьте Supabase Dashboard** - убедитесь, что проект активен
4. **Проверьте .env файл** - все переменные должны быть установлены

## 🎯 Ожидаемый результат

После исправления вы должны увидеть:
```
✅ Using real Supabase configuration
✅ Supabase connection test successful
🚀 Server running on port 8052
```

И авторизация по коду активации должна работать без ошибок.
