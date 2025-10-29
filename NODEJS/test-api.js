// Тестируем API авторизации
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testAPI() {
  console.log('🧪 Тестируем API авторизации...\n');

  const testCodes = [
    'TEST123',
    'cc3cde1c-ebe6-4a2a-ba37-5360a35e8662'
  ];

  for (const activationCode of testCodes) {
    console.log(`🔍 Тестируем код: ${activationCode}`);
    
    try {
      const response = await axios.post(`${BASE_URL}/auth/login/activation-code`, {
        activationCode: activationCode
      });
      
      console.log('✅ Успешная авторизация:');
      console.log(`   📧 Email: ${response.data.user.email}`);
      console.log(`   👤 Имя: ${response.data.user.fullName}`);
      console.log(`   📊 Статус: ${response.data.user.status}`);
      console.log(`   🔑 Токен: ${response.data.token.substring(0, 50)}...`);
      
      // Тестируем защищенный эндпоинт
      try {
        const profileResponse = await axios.get(`${BASE_URL}/profiles/search?email=${response.data.user.email}`, {
          headers: {
            'Authorization': `Bearer ${response.data.token}`
          }
        });
        
        console.log('✅ Профиль найден:', profileResponse.data);
      } catch (profileError) {
        console.log('⚠️  Профиль не найден или ошибка:', profileError.response?.data?.error || profileError.message);
      }
      
    } catch (error) {
      console.log('❌ Ошибка авторизации:', error.response?.data?.error || error.message);
    }
    
    console.log('');
  }
}

// Проверяем, что сервер запущен
async function checkServer() {
  try {
    await axios.get(`${BASE_URL}/health`);
    console.log('✅ Сервер запущен');
    return true;
  } catch (error) {
    console.log('❌ Сервер не запущен. Запустите: npm start');
    return false;
  }
}

async function main() {
  const serverRunning = await checkServer();
  if (serverRunning) {
    await testAPI();
  }
}

main().catch(console.error);