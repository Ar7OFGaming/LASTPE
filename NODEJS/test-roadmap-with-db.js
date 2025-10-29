// Тестируем роад-мапу с загрузкой данных из БД
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';
const WEBHOOK_URL = 'https://guglovskij.app.n8n.cloud/webhook/80552cbe-5ea0-4832-90ec-30cbad5d81b0';

async function testRoadmapWithDB() {
  console.log('🗺️ Тестируем роад-мапу с загрузкой данных из БД...\n');

  try {
    // 1. Авторизация
    console.log('1️⃣ Авторизация');
    const authResponse = await axios.post(`${BASE_URL}/auth/login/activation-code`, {
      activationCode: 'TEST123'
    });
    
    console.log('✅ Авторизация успешна:', authResponse.data.user.email);
    const token = authResponse.data.token;

    // 2. Получаем профиль
    console.log('\n2️⃣ Получение профиля');
    const profileResponse = await axios.get(`${BASE_URL}/profiles/search?email=test@example.com`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    console.log('✅ Профиль получен');
    console.log('   - User ID:', profileResponse.data.userId);
    console.log('   - Email:', profileResponse.data.employeeEmail);
    console.log('   - Selected Role:', profileResponse.data.selectedRole ? 'Назначена' : 'Не назначена');
    
    if (profileResponse.data.selectedRole) {
      console.log('   - Role Title:', profileResponse.data.selectedRole.title);
      console.log('   - Role ID:', profileResponse.data.selectedRole.id);
    }

    // 3. Тестируем webhook роад-мапы
    console.log('\n3️⃣ Тестирование webhook роад-мапы');
    
    if (profileResponse.data.selectedRole) {
      const payload = {
        userEmail: profileResponse.data.employeeEmail,
        userName: profileResponse.data.employeeName,
        selectedRole: {
          id: profileResponse.data.selectedRole.id,
          title: profileResponse.data.selectedRole.title,
          description: profileResponse.data.selectedRole.description,
          roleType: profileResponse.data.selectedRole.roleType
        },
        profileData: profileResponse.data.profileData || {},
        timestamp: new Date().toISOString()
      };
      
      console.log('📤 Отправляем запрос на webhook:', payload);
      
      const webhookResponse = await axios.post(WEBHOOK_URL, payload, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 30000
      });
      
      console.log('✅ Webhook роад-мапы вызван успешно');
      console.log('   - Status:', webhookResponse.status);
      console.log('   - Response:', webhookResponse.data);
      
    } else {
      console.log('⚠️ Роль не назначена, пропускаем тест webhook');
    }

    console.log('\n🎉 ТЕСТ РОАД-МАПЫ С БД ПРОЙДЕН УСПЕШНО!');
    console.log('\n📋 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Выберите роль из списка (если не выбрана)');
    console.log('   5. Нажмите на кнопку "Построение роад-мапы(курсы)"');
    console.log('   6. Проверьте, что данные загружаются из БД и отправляются на webhook');
    console.log('   7. Откройте консоль (F12) для просмотра логов');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testRoadmapWithDB().catch(console.error);
