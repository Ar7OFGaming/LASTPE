@echo off
echo 🔧 Исправляем проблемы с базой данных...

echo 📦 Устанавливаем зависимости Node.js...
npm install

echo 🗄️ Исправляем схему базы данных...
echo Выполните следующие SQL команды в вашей базе данных:
echo 1. Запустите: NODEJS/fix-profiles-schema.sql
echo 2. Запустите: NODEJS/setup-job-roles.sql

echo ✅ Исправления готовы!
echo Теперь запустите: npm start
pause
