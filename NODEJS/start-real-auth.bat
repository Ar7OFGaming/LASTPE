@echo off
echo 🚀 Запускаем приложение с реальной авторизацией через Supabase...

echo.
echo 📦 Устанавливаем зависимости...
call npm install

echo.
echo 🔧 Настраиваем окружение...
call setup-env.bat

echo.
echo 🗄️  Вставляем тестовые данные в Supabase...
echo Выполняем SQL скрипт...

echo.
echo 📊 Вставляем тестовые данные...
psql "postgresql://postgres.fqyklholxklhwydksazc:2455767877_start@aws-1-us-east-1.pooler.supabase.com:6543/postgres" -f insert-real-test-data.sql

echo.
echo 🎯 Запускаем сервер...
echo.
echo 🌐 Сервер будет доступен по адресу: http://localhost:8052
echo 📱 Тестовые коды активации:
echo    - TEST123 (test@example.com)
echo    - EMP456 (employee@company.com)  
echo    - DEV789 (developer@company.com)
echo.
echo 🔧 Для тестирования API запустите: node test-auth.js
echo.

call npm start
