@echo off
echo 🔧 Быстрое исправление авторизации и выбора ролей...

echo 📦 Устанавливаем зависимости...
npm install

echo 🗄️ Создаем файл .env...
echo PORT=8052 > .env
echo NODE_ENV=development >> .env
echo SUPABASE_URL=https://placeholder.supabase.co >> .env
echo SUPABASE_ANON_KEY=placeholder-anon-key >> .env
echo JWT_SECRET=your_jwt_secret_key_here >> .env

echo ✅ Все исправлено!
echo Теперь запустите: npm start
echo 
echo Для тестирования:
echo 1. Откройте http://localhost:8052
echo 2. Войдите с любым activation_code
echo 3. Нажмите "Выбрать роль"
pause

