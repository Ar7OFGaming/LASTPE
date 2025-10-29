// Тестируем создание профиля с детальной диагностикой
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testProfileCreate() {
  console.log('🧪 Тестируем создание профиля с детальной диагностикой...\n');

  try {
    // Тест 1: Создание профиля без аутентификации
    console.log('1️⃣ Тест: Создание профиля без аутентификации');
    try {
      const response = await axios.post(`${BASE_URL}/profile/create`, {
        employeeEmail: 'test2@example.com',
        employeeName: 'Test User 2'
      });
      console.log('✅ Успешно:', response.data);
    } catch (error) {
      console.log('❌ Ошибка:', error.response?.status, error.response?.data);
    }

    // Тест 2: Создание профиля с аутентификацией
    console.log('\n2️⃣ Тест: Создание профиля с аутентификацией');
    try {
      // Сначала авторизуемся
      const authResponse = await axios.post(`${BASE_URL}/auth/login/activation-code`, {
        activationCode: 'TEST123'
      });
      
      console.log('✅ Авторизация успешна:', authResponse.data.user.email);
      
      // Теперь создаем профиль с токеном
      const createResponse = await axios.post(`${BASE_URL}/profile/create`, {
        employeeEmail: 'test3@example.com',
        employeeName: 'Test User 3'
      }, {
        headers: {
          'Authorization': `Bearer ${authResponse.data.token}`
        }
      });
      
      console.log('✅ Профиль создан:', createResponse.data);
      
    } catch (error) {
      console.log('❌ Ошибка:', error.response?.status, error.response?.data);
    }

    // Тест 3: Проверяем маршрут напрямую
    console.log('\n3️⃣ Тест: Проверка маршрута напрямую');
    try {
      const response = await axios.get(`${BASE_URL}/profile/create`);
      console.log('✅ GET запрос работает:', response.data);
    } catch (error) {
      console.log('❌ GET запрос не работает:', error.response?.status, error.response?.data);
    }

  } catch (error) {
    console.log('❌ Общая ошибка:', error.message);
  }
}

testProfileCreate().catch(console.error);
