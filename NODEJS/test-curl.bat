@echo off
echo 🧪 Тестируем API авторизации...

echo.
echo 🔍 Тест 1: Код TEST123
curl -X POST http://localhost:8052/api/auth/login/activation-code ^
  -H "Content-Type: application/json" ^
  -d "{\"activationCode\": \"TEST123\"}"

echo.
echo.
echo 🔍 Тест 2: Код cc3cde1c-ebe6-4a2a-ba37-5360a35e8662
curl -X POST http://localhost:8052/api/auth/login/activation-code ^
  -H "Content-Type: application/json" ^
  -d "{\"activationCode\": \"cc3cde1c-ebe6-4a2a-ba37-5360a35e8662\"}"

echo.
echo.
echo ✅ Тестирование завершено!
