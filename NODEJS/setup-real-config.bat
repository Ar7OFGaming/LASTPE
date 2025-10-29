@echo off
echo 🔧 Настройка реальной конфигурации Supabase...

echo Введите ваши данные Supabase:
echo.

set /p SUPABASE_URL="SUPABASE_URL (https://xxx.supabase.co): "
set /p SUPABASE_ANON_KEY="SUPABASE_ANON_KEY: "
set /p SUPABASE_SERVICE_KEY="SUPABASE_SERVICE_ROLE_KEY (опционально): "

echo.
echo Создаем файл .env...

echo PORT=8052 > .env
echo NODE_ENV=development >> .env
echo SUPABASE_URL=%SUPABASE_URL% >> .env
echo SUPABASE_ANON_KEY=%SUPABASE_ANON_KEY% >> .env
echo SUPABASE_SERVICE_ROLE_KEY=%SUPABASE_SERVICE_KEY% >> .env
echo JWT_SECRET=your_jwt_secret_key_here >> .env

echo.
echo ✅ Конфигурация создана!
echo.
echo Теперь выполните в Supabase:
echo 1. Запустите insert-test-data.sql
echo 2. Запустите: npm start
echo.
pause
