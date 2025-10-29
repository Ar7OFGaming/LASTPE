@echo off
echo 🚀 Запускаем финальную версию с исправленной авторизацией...

echo.
echo 📦 Устанавливаем зависимости...
call npm install

echo.
echo 📊 Вставляем тестового пользователя...
node insert-test-user.js

echo.
echo 🧪 Тестируем авторизацию...
node test-auth.js

echo.
echo 🎯 Запускаем сервер...
echo.
echo 🌐 Сервер: http://localhost:8052
echo 📱 Тестовые коды:
echo    - TEST123 (test@example.com)
echo    - cc3cde1c-ebe6-4a2a-ba37-5360a35e8662 (artem.sharangovich2@gmail.com)
echo.
echo 🧪 Для тестирования API запустите: test-curl.bat
echo.

call npm start