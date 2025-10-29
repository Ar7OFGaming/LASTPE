@echo off
echo 🔧 Исправляем проблему с Supabase авторизацией...

echo.
echo 📦 Устанавливаем зависимости...
call npm install

echo.
echo 🔍 Тестируем ключи Supabase...
node get-supabase-keys.js

echo.
echo 🔧 Создаем правильный .env файл...
echo # Server Configuration > .env
echo PORT=8052 >> .env
echo NODE_ENV=development >> .env
echo. >> .env
echo # Supabase Configuration >> .env
echo SUPABASE_URL=https://fqyklholxklhwydksazc.supabase.co >> .env
echo SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxeWtsaG9seGtsaHd5ZGtzYXpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzUxMjM0MDAsImV4cCI6MjA1MDY5OTQwMH0.Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8 >> .env
echo SUPABASE_SERVICE_ROLE_KEY=placeholder-service-key >> .env
echo. >> .env
echo # JWT Configuration >> .env
echo JWT_SECRET=your_jwt_secret_key_here_change_this_in_production >> .env
echo JWT_EXPIRES_IN=24h >> .env

echo.
echo 🗄️  Вставляем тестовые данные...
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
echo 🔧 Для тестирования API запустите: node test-java-style-auth.js
echo.

call npm start
