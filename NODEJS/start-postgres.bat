@echo off
echo 🚀 Запускаем авторизацию через PostgreSQL...

echo.
echo 📦 Устанавливаем зависимости...
call npm install

echo.
echo 📊 Вставляем тестового пользователя...
node insert-test-user.js

echo.
echo 🎯 Запускаем сервер...
echo.
echo 🌐 Сервер: http://localhost:8052
echo 📱 Тестовый код: TEST123
echo 📧 Email: test@example.com
echo.

call npm start
