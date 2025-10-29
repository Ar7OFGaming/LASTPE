@echo off
echo 🚀 Запускаем Evalyze с исправленной авторизацией и выбором ролей...

echo 📦 Устанавливаем зависимости...
npm install

echo 🗄️ Создаем конфигурацию...
echo PORT=8052 > .env
echo NODE_ENV=development >> .env
echo SUPABASE_URL=https://placeholder.supabase.co >> .env
echo SUPABASE_ANON_KEY=placeholder-anon-key >> .env
echo JWT_SECRET=your_jwt_secret_key_here >> .env

echo 🚀 Запускаем сервер...
echo Откройте http://localhost:8052 в браузере
echo 
echo Для тестирования:
echo 1. Войдите с любым activation_code (например: test123)
echo 2. Нажмите "Выбрать роль из списка"
echo 3. Выберите любую роль
echo 
echo Нажмите Ctrl+C для остановки сервера
npm start

