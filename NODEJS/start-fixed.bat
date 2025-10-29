@echo off
echo 🚀 Запускаем исправленную авторизацию...

echo.
echo 📦 Устанавливаем зависимости...
call npm install

echo.
echo 🔧 Настраиваем .env файл...
call setup-env-real.bat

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
