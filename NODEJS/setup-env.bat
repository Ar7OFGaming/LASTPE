@echo off
echo Создаем файл .env...

echo # Server Configuration > .env
echo PORT=8052 >> .env
echo NODE_ENV=development >> .env
echo. >> .env
echo # Supabase Configuration >> .env
echo SUPABASE_URL=https://fqyklholxklhwydksazc.supabase.co >> .env
echo SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxeWtsaG9seGtsaHd5ZGtzYXpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzUxMjM0MDAsImV4cCI6MjA1MDY5OTQwMH0.placeholder >> .env
echo SUPABASE_SERVICE_ROLE_KEY=placeholder-service-key >> .env
echo. >> .env
echo # JWT Configuration >> .env
echo JWT_SECRET=your_jwt_secret_key_here_change_this_in_production >> .env
echo JWT_EXPIRES_IN=24h >> .env
echo. >> .env
echo # Google OAuth Configuration >> .env
echo GOOGLE_CLIENT_ID=340752343067-79ipapn7o97qd8ibqvgpjg4687fm7jo7.apps.googleusercontent.com >> .env
echo GOOGLE_CLIENT_SECRET=your_google_client_secret >> .env
echo GOOGLE_REDIRECT_URI=http://localhost:8052/api/auth/google/callback >> .env
echo. >> .env
echo # n8n Webhook URLs >> .env
echo WEBHOOK_ANALYZE_COMPETENCIES=https://guglovskij.app.n8n.cloud/webhook/0d0a654b-772e-447a-9223-8b443f788175 >> .env
echo WEBHOOK_ASSIGN_JOB_ROLE=https://guglovskij.app.n8n.cloud/webhook/113447c6-c39e-410c-ab15-4f5ab7809fd9 >> .env
echo WEBHOOK_GENERATE_AI_PROFILE=https://guglovskij.app.n8n.cloud/webhook/bbd2959f-bedc-43fc-a558-69c0fe7b4db >> .env
echo. >> .env
echo # File Upload Configuration >> .env
echo UPLOAD_DIR=uploads >> .env
echo MAX_FILE_SIZE=10485760 >> .env
echo. >> .env
echo # CORS Configuration >> .env
echo CORS_ORIGIN=http://localhost:3000 >> .env

echo ✅ Файл .env создан!
echo Теперь замените SUPABASE_URL и SUPABASE_ANON_KEY на ваши реальные данные
pause
