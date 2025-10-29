@echo off
echo 🧪 Тестируем API job-roles через HTTP...

echo.
echo 🔍 Тест 1: Получение всех ролей (без аутентификации)
curl -X GET http://localhost:8052/api/job-roles

echo.
echo.
echo 🔍 Тест 2: Авторизация и получение ролей
echo Сначала авторизуемся...
curl -X POST http://localhost:8052/api/auth/login/activation-code ^
  -H "Content-Type: application/json" ^
  -d "{\"activationCode\": \"TEST123\"}"

echo.
echo.
echo ✅ Тестирование завершено!
echo.
echo 💡 Если видите роли в первом тесте - API работает!
echo 💡 Если видите токен во втором тесте - авторизация работает!
