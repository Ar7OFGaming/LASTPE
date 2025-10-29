@echo off
echo 🔧 Исправляем авторизацию...

echo 📦 Устанавливаем зависимости...
npm install

echo 🗄️ Создаем файл .env...
call setup-env.bat

echo ✅ Авторизация исправлена!
echo Теперь запустите: npm start
echo 
echo Для тестирования используйте любой activation_code
pause
