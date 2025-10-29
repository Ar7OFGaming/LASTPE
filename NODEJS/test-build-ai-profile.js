// Тестируем исправление функции buildAIProfile
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testBuildAIProfile() {
  console.log('🧪 Тестируем исправление функции buildAIProfile...\n');

  try {
    // 1. Авторизация
    console.log('1️⃣ Авторизация');
    const authResponse = await axios.post(`${BASE_URL}/auth/login/activation-code`, {
      activationCode: 'TEST123'
    });
    
    console.log('✅ Авторизация успешна:', authResponse.data.user.email);
    const token = authResponse.data.token;

    // 2. Тестируем старый маршрут (должен вернуть 404)
    console.log('\n2️⃣ Тестируем старый маршрут (должен вернуть 404)');
    try {
      await axios.get(`${BASE_URL}/profile/email/test@example.com`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      console.log('❌ Старый маршрут не должен работать');
    } catch (error) {
      if (error.response?.status === 404) {
        console.log('✅ Старый маршрут правильно возвращает 404');
      } else {
        console.log('❌ Неожиданная ошибка:', error.response?.status);
      }
    }

    // 3. Тестируем новый маршрут (должен работать)
    console.log('\n3️⃣ Тестируем новый маршрут (должен работать)');
    const profileResponse = await axios.get(`${BASE_URL}/profiles/search?email=test@example.com`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    console.log('✅ Новый маршрут работает');
    console.log('   - Status:', profileResponse.status);
    console.log('   - User ID:', profileResponse.data.userId);
    console.log('   - Email:', profileResponse.data.employeeEmail);
    console.log('   - Selected Role:', profileResponse.data.selectedRole ? 'Есть' : 'Нет');

    // 4. Проверяем структуру ответа
    console.log('\n4️⃣ Проверяем структуру ответа');
    const profileData = profileResponse.data;
    
    if (profileData.profileData && typeof profileData.profileData === 'object') {
      console.log('✅ profileData найден и является объектом');
      console.log('   - Keys:', Object.keys(profileData.profileData));
      
      if (profileData.profileData.hard_skills) {
        console.log('   - Hard skills count:', profileData.profileData.hard_skills.length);
      }
      if (profileData.profileData.meta_skills) {
        console.log('   - Meta skills count:', profileData.profileData.meta_skills.length);
      }
    } else {
      console.log('⚠️  profileData не найден или не является объектом');
    }

    console.log('\n🎯 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Нажмите "Создать мой AI-профиль"');
    console.log('   5. Проверьте, что ошибка 404 больше не появляется');
    console.log('   6. Проверьте, что отображаются гистограммы навыков');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testBuildAIProfile().catch(console.error);
