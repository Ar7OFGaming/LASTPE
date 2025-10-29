@echo off
echo 🚀 Запускаем сервер с исправленными job-roles...

echo.
echo 📦 Устанавливаем зависимости...
call npm install

echo.
echo 📊 Вставляем тестового пользователя...
node insert-test-user.js

echo.
echo 📊 Вставляем тестовые роли...
node insert-job-roles.js

echo.
echo 🧪 Тестируем API...
node test-job-roles-api.js

echo.
echo 🎯 Запускаем сервер...
echo.
echo 🌐 Сервер: http://localhost:8052
echo 📱 Тестовый код: TEST123
echo 📧 Email: test@example.com
echo.
echo 🧪 Тестируйте выбор роли в браузере!
echo.

call npm start
