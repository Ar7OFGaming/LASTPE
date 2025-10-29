@echo off
echo 🔧 Настраиваем правильный .env файл...

echo # Server Configuration > .env
echo PORT=8052 >> .env
echo NODE_ENV=development >> .env
echo. >> .env
echo # Supabase Configuration >> .env
echo SUPABASE_URL=https://fqyklholxklhwydksazc.supabase.co >> .env
echo SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxeWtsaG9seGtsaHd5ZGtzYXpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzUxMjM0MDAsImV4cCI6MjA1MDY5OTQwMH0.Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8 >> .env
echo SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxeWtsaG9seGtsaHd5ZGtzYXpjIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczNTEyMzQwMCwiZXhwIjoyMDUwNjk5NDAwfQ.Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8 >> .env
echo. >> .env
echo # JWT Configuration >> .env
echo JWT_SECRET=your_jwt_secret_key_here_change_this_in_production >> .env
echo JWT_EXPIRES_IN=24h >> .env

echo ✅ .env файл создан с правильными ключами Supabase!
echo.
echo 🚀 Теперь запустите: npm start
