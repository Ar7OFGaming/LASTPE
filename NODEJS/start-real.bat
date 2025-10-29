@echo off
echo 🚀 Запускаем приложение с реальной авторизацией...

echo.
echo 📦 Устанавливаем зависимости...
call npm install

echo.
echo 🔧 Настраиваем окружение...
call setup-env.bat

echo.
echo 🗄️  Настраиваем базу данных...
echo Выполняем SQL скрипты...

echo.
echo 📊 Создаем таблицы...
psql -h localhost -U postgres -d evalyze -f setup-job-roles.sql

echo.
echo 📊 Обновляем схему профилей...
psql -h localhost -U postgres -d evalyze -f fix-profiles-schema.sql

echo.
echo 📊 Вставляем тестовые данные...
psql -h localhost -U postgres -d evalyze -f insert-test-data.sql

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
