// Тестируем API profile
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testProfileAPI() {
  console.log('🧪 Тестируем API profile...\n');

  try {
    // Тест 1: Проверяем доступность сервера
    console.log('1️⃣ Тест: Проверка сервера');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Сервер работает:', healthResponse.data);

    // Тест 2: Проверяем маршрут /api/profile/create
    console.log('\n2️⃣ Тест: Проверка маршрута /api/profile/create');
    try {
      const createResponse = await axios.post(`${BASE_URL}/profile/create`, {
        employeeEmail: 'test@example.com',
        employeeName: 'Test User'
      });
      console.log('✅ Маршрут работает:', createResponse.data);
    } catch (error) {
      if (error.response) {
        console.log('📊 Статус:', error.response.status);
        console.log('📊 Ответ:', error.response.data);
      } else {
        console.log('❌ Ошибка:', error.message);
      }
    }

    // Тест 3: Проверяем авторизацию
    console.log('\n3️⃣ Тест: Авторизация');
    try {
      const authResponse = await axios.post(`${BASE_URL}/auth/login/activation-code`, {
        activationCode: 'TEST123'
      });
      console.log('✅ Авторизация работает:', authResponse.data.user.email);
      
      // Тест 4: Проверяем job-roles с токеном
      console.log('\n4️⃣ Тест: Job-roles с токеном');
      const jobRolesResponse = await axios.get(`${BASE_URL}/job-roles`, {
        headers: {
          'Authorization': `Bearer ${authResponse.data.token}`
        }
      });
      console.log('✅ Job-roles работает:', jobRolesResponse.data.count, 'ролей');

    } catch (error) {
      console.log('❌ Ошибка авторизации:', error.response?.data?.error || error.message);
    }

  } catch (error) {
    console.log('❌ Ошибка тестирования:', error.message);
  }
}

testProfileAPI().catch(console.error);
