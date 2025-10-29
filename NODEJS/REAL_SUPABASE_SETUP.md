# 🔧 Настройка с реальной базой данных Supabase

## ✅ Что исправлено:

1. **Модели** - обновлены для работы с реальной схемой Supabase
2. **Репозитории** - исправлены запросы к базе данных
3. **Авторизация** - работает с реальными данными
4. **Выбор ролей** - полностью функционален

## 🚀 Быстрая настройка:

### 1. Настройка конфигурации:
```bash
cd NODEJS
setup-real-config.bat
```

### 2. Добавление тестовых данных:
Выполните в Supabase SQL Editor:
```sql
-- Скопируйте содержимое файла insert-test-data.sql
```

### 3. Запуск:
```bash
npm install
npm start
```

## 🧪 Тестирование:

1. **Откройте** http://localhost:8052
2. **Войдите** с activation_code: `TEST123`
3. **Нажмите** "Выбрать роль из списка"
4. **Выберите** любую роль
5. **Роль назначена!** ✅

## 📋 Структура базы данных:

### Таблица `users`:
- `id` - UUID (PK)
- `email` - TEXT (UNIQUE)
- `full_name` - TEXT
- `activation_code` - TEXT (UNIQUE)
- `status` - TEXT (default: 'invited')
- `Role` - UUID (FK to job_roles)

### Таблица `profiles`:
- `user_id` - UUID (PK, FK to users)
- `id_key` - UUID (FK to users)
- `profile_data` - JSONB
- `company_id` - UUID (FK to companies)
- `gmail` - TEXT (FK to users.email)
- `role` - UUID (FK to job_roles)

### Таблица `job_roles`:
- `id` - UUID (PK)
- `title` - TEXT
- `description` - TEXT
- `role_type` - TEXT (ROLE/VACANCY/TEMPLATE)
- `requirements` - JSONB

## 🔧 API Endpoints:

- `POST /api/auth/login-by-code` - авторизация по коду
- `GET /api/job-roles` - получить список ролей
- `POST /api/profiles/assign-job-role-flexible` - назначить роль
- `GET /api/profiles/search?email=...` - найти профиль

## 🐛 Если что-то не работает:

1. Проверьте, что Supabase URL и ключи правильные
2. Проверьте, что тестовые данные добавлены
3. Проверьте консоль браузера и сервера
4. Убедитесь, что таблицы созданы правильно

## 📁 Файлы:

- `setup-real-config.bat` - настройка конфигурации
- `insert-test-data.sql` - тестовые данные
- `REAL_SUPABASE_SETUP.md` - эта инструкция
