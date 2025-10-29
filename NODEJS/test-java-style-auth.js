// Тестирование авторизации в стиле Java
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testJavaStyleAuth() {
  console.log('🧪 Тестируем авторизацию в стиле Java...\n');

  // 1. Тест регистрации компании
  console.log('1️⃣ Тестируем регистрацию компании:');
  try {
    const registerResponse = await axios.post(`${BASE_URL}/auth/register`, {
      email: 'company@test.com',
      password: 'password123',
      fullName: 'Test Company',
      companyName: 'Test Company Ltd',
      role: 'COMPANY'
    });

    console.log('✅ Регистрация компании:', {
      success: registerResponse.data.token ? 'Да' : 'Нет',
      email: registerResponse.data.email,
      role: registerResponse.data.role,
      message: registerResponse.data.message
    });

    // Сохраняем токен для дальнейших тестов
    const companyToken = registerResponse.data.token;
    
    // 2. Тест входа компании
    console.log('\n2️⃣ Тестируем вход компании:');
    const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'company@test.com',
      password: 'password123'
    });

    console.log('✅ Вход компании:', {
      success: loginResponse.data.token ? 'Да' : 'Нет',
      email: loginResponse.data.email,
      role: loginResponse.data.role,
      message: loginResponse.data.message
    });

    // 3. Тест создания сотрудника
    console.log('\n3️⃣ Тестируем создание сотрудника:');
    const createEmployeeResponse = await axios.post(`${BASE_URL}/auth/create-employee`, {
      fullName: 'Test Employee',
      email: 'employee@test.com',
      telegramChatId: '123456789'
    }, {
      headers: {
        'Authorization': `Bearer ${companyToken}`
      }
    });

    console.log('✅ Создание сотрудника:', {
      success: createEmployeeResponse.data.message?.includes('successfully') ? 'Да' : 'Нет',
      email: createEmployeeResponse.data.email,
      activationCode: createEmployeeResponse.data.companyName, // В нашем случае это activation_code
      message: createEmployeeResponse.data.message
    });

    // 4. Тест входа сотрудника по коду активации
    console.log('\n4️⃣ Тестируем вход сотрудника по коду активации:');
    const activationCode = createEmployeeResponse.data.companyName; // activation_code
    const employeeLoginResponse = await axios.post(`${BASE_URL}/auth/login-by-code`, {
      activationCode: activationCode
    });

    console.log('✅ Вход сотрудника:', {
      success: employeeLoginResponse.data.token ? 'Да' : 'Нет',
      email: employeeLoginResponse.data.email,
      role: employeeLoginResponse.data.role,
      message: employeeLoginResponse.data.message
    });

    // 5. Тест получения текущего пользователя
    console.log('\n5️⃣ Тестируем получение текущего пользователя:');
    const meResponse = await axios.get(`${BASE_URL}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${companyToken}`
      }
    });

    console.log('✅ Текущий пользователь:', {
      success: meResponse.data ? 'Да' : 'Нет',
      email: meResponse.data.email,
      role: meResponse.data.role
    });

  } catch (error) {
    console.log('❌ Ошибка:', {
      message: error.response?.data?.error || error.message,
      status: error.response?.status
    });
  }

  console.log('\n🎯 Тестирование завершено!');
  console.log('\n💡 Если тесты не прошли, убедитесь что:');
  console.log('1. Сервер запущен (npm start)');
  console.log('2. База данных настроена');
  console.log('3. Все зависимости установлены (npm install)');
}

// Запускаем тесты
testJavaStyleAuth().catch(console.error);
