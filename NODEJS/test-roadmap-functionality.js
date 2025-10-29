// Тестируем функциональность роад-мапы курсов
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';
const WEBHOOK_URL = 'https://guglovskij.app.n8n.cloud/webhook/80552cbe-5ea0-4832-90ec-30cbad5d81b0';

async function testRoadmapFunctionality() {
  console.log('🗺️ Тестируем функциональность роад-мапы курсов...\n');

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
        selectedRole: {
          id: profileResponse.data.selectedRole.id,
          title: profileResponse.data.selectedRole.title,
          description: profileResponse.data.selectedRole.description,
          roleType: profileResponse.data.selectedRole.roleType
        },
        timestamp: new Date().toISOString()
      };
      
      console.log('📤 Отправляем запрос на webhook:', payload);
      
      const webhookResponse = await axios.post(WEBHOOK_URL, payload, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 30000 // 30 секунд таймаут
      });
      
      console.log('✅ Webhook роад-мапы вызван успешно');
      console.log('   - Status:', webhookResponse.status);
      console.log('   - Response:', webhookResponse.data);
      
    } else {
      console.log('⚠️ Роль не назначена, пропускаем тест webhook');
    }

    // 4. Получаем список ролей для тестирования
    console.log('\n4️⃣ Получение списка ролей');
    const rolesResponse = await axios.get(`${BASE_URL}/job-roles`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    console.log('✅ Роли получены:', rolesResponse.data.count, 'ролей');
    
    if (rolesResponse.data.data && rolesResponse.data.data.length > 0) {
      const testRole = rolesResponse.data.data[0];
      console.log('   - Тестовая роль:', testRole.title);
      
      // Тестируем webhook с тестовой ролью
      console.log('\n5️⃣ Тестирование webhook с тестовой ролью');
      
      const testPayload = {
        userEmail: 'test@example.com',
        selectedRole: {
          id: testRole.id,
          title: testRole.title,
          description: testRole.description,
          roleType: testRole.roleType
        },
        timestamp: new Date().toISOString()
      };
      
      console.log('📤 Отправляем тестовый запрос на webhook:', testPayload);
      
      const testWebhookResponse = await axios.post(WEBHOOK_URL, testPayload, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 30000
      });
      
      console.log('✅ Тестовый webhook роад-мапы вызван успешно');
      console.log('   - Status:', testWebhookResponse.status);
      console.log('   - Response:', testWebhookResponse.data);
    }

    console.log('\n🎉 ТЕСТ РОАД-МАПЫ ПРОЙДЕН УСПЕШНО!');
    console.log('\n📋 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Выберите роль из списка (если не выбрана)');
    console.log('   5. Проверьте, что кнопка "Построение роад-мапы(курсы)" появилась');
    console.log('   6. Нажмите на кнопку роад-мапы');
    console.log('   7. Проверьте, что запрос отправлен на webhook');
    console.log('   8. Откройте консоль (F12) для просмотра логов');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testRoadmapFunctionality().catch(console.error);
