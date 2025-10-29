// Тестируем видимость кнопки роад-мапы
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testButtonVisible() {
  console.log('🔍 Тестируем видимость кнопки роад-мапы...\n');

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

    // 3. Проверяем HTML страницы
    console.log('\n3️⃣ Проверка HTML страницы');
    const pageResponse = await axios.get('http://localhost:8052/profile');
    
    // Ищем кнопку в HTML
    const roadmapBtnMatch = pageResponse.data.match(/id="roadmapBtn"[^>]*style="([^"]*)"/);
    if (roadmapBtnMatch) {
      console.log('✅ Кнопка roadmapBtn найдена в HTML');
      console.log('   - Style attribute:', roadmapBtnMatch[1]);
      
      if (roadmapBtnMatch[1].includes('inline-block')) {
        console.log('✅ Кнопка должна быть видна (display: inline-block)');
      } else if (roadmapBtnMatch[1].includes('none')) {
        console.log('⚠️ Кнопка скрыта (display: none)');
      } else {
        console.log('ℹ️ Неизвестный стиль отображения:', roadmapBtnMatch[1]);
      }
    } else {
      console.log('❌ Кнопка roadmapBtn НЕ найдена в HTML');
    }

    console.log('\n🎯 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Обновите страницу (F5)');
    console.log('   5. Прокрутите вниз до секции AI-профиля');
    console.log('   6. Ищите зеленую кнопку "Построение роад-мапы(курсы)"');
    console.log('   7. Если кнопка не видна, откройте консоль (F12) и проверьте логи');
    console.log('   8. В консоли выполните: document.getElementById("roadmapBtn")');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testButtonVisible().catch(console.error);
