// Тестируем отображение кнопки роад-мапы
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testButtonDisplay() {
  console.log('🔍 Тестируем отображение кнопки роад-мапы...\n');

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
      console.log('   - Role Description:', profileResponse.data.selectedRole.description);
    }

    // 3. Проверяем HTML страницы
    console.log('\n3️⃣ Проверка HTML страницы');
    const pageResponse = await axios.get('http://localhost:8052/profile');
    
    if (pageResponse.data.includes('roadmapBtn')) {
      console.log('✅ Кнопка roadmapBtn найдена в HTML');
    } else {
      console.log('❌ Кнопка roadmapBtn НЕ найдена в HTML');
    }
    
    if (pageResponse.data.includes('buildRoadmap()')) {
      console.log('✅ Функция buildRoadmap() найдена в HTML');
    } else {
      console.log('❌ Функция buildRoadmap() НЕ найдена в HTML');
    }
    
    if (pageResponse.data.includes('Построение роад-мапы')) {
      console.log('✅ Текст кнопки "Построение роад-мапы" найден в HTML');
    } else {
      console.log('❌ Текст кнопки "Построение роад-мапы" НЕ найден в HTML');
    }

    console.log('\n🎯 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Откройте консоль разработчика (F12)');
    console.log('   5. Выполните команду: document.getElementById("roadmapBtn")');
    console.log('   6. Проверьте, что элемент найден');
    console.log('   7. Выполните команду: document.getElementById("roadmapBtn").style.display');
    console.log('   8. Проверьте, что значение "inline-block" или "block"');
    console.log('   9. Если кнопка скрыта, выполните: document.getElementById("roadmapBtn").style.display = "inline-block"');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testButtonDisplay().catch(console.error);
