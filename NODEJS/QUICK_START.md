# 🚀 Быстрый старт - Авторизация и выбор ролей

## ✅ Что исправлено:

1. **Авторизация по activation_code** - работает в мок-режиме
2. **Выбор ролей** - полностью функционален
3. **API endpoints** - все настроены
4. **Фронтенд** - готов к работе

## 🚀 Запуск:

### Windows:
```bash
cd NODEJS
quick-fix.bat
npm start
```

### Linux/Mac:
```bash
cd NODEJS
npm install
echo "PORT=8052" > .env
echo "NODE_ENV=development" >> .env
echo "SUPABASE_URL=https://placeholder.supabase.co" >> .env
echo "SUPABASE_ANON_KEY=placeholder-anon-key" >> .env
echo "JWT_SECRET=your_jwt_secret_key_here" >> .env
npm start
```

## 🧪 Тестирование:

1. **Откройте** http://localhost:8052
2. **Войдите** с любым activation_code (например: `test123`)
3. **Нажмите** "Выбрать роль из списка"
4. **Выберите** любую роль из списка
5. **Роль назначена!** ✅

## 📋 API Endpoints:

- `POST /api/auth/login-by-code` - авторизация по коду
- `GET /api/job-roles` - получить список ролей
- `POST /api/profiles/assign-job-role-flexible` - назначить роль
- `GET /api/profiles/search?email=...` - найти профиль

## 🔧 Что работает:

- ✅ Авторизация по activation_code
- ✅ Загрузка списка ролей
- ✅ Выбор и назначение ролей
- ✅ Создание профилей
- ✅ Мок-режим для тестирования

## 🐛 Если что-то не работает:

1. Проверьте, что сервер запущен на порту 8052
2. Проверьте консоль браузера на ошибки
3. Проверьте консоль сервера на ошибки
4. Убедитесь, что файл .env создан

## 📁 Файлы:

- `quick-fix.bat` - скрипт быстрого исправления
- `QUICK_START.md` - эта инструкция
- `.env` - конфигурация (создается автоматически)

