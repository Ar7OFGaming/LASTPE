// Финальный тест кнопки роад-мапы
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testFinalButton() {
  console.log('🎯 ФИНАЛЬНЫЙ ТЕСТ КНОПКИ РОАД-МАПЫ\n');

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
    const roadmapBtnMatch = pageResponse.data.match(/id="roadmapBtn"[^>]*>/);
    if (roadmapBtnMatch) {
      console.log('✅ Кнопка roadmapBtn найдена в HTML');
      
      // Проверяем стиль отображения
      const styleMatch = pageResponse.data.match(/id="roadmapBtn"[^>]*style="([^"]*)"/);
      if (styleMatch) {
        console.log('   - Style attribute:', styleMatch[1]);
        if (styleMatch[1].includes('none')) {
          console.log('   - Кнопка скрыта (display: none)');
        } else {
          console.log('   - Кнопка видна');
        }
      }
      
      // Проверяем текст кнопки
      const textMatch = pageResponse.data.match(/id="roadmapBtn"[^>]*>[\s\S]*?Построение роад-мапы/);
      if (textMatch) {
        console.log('   - Текст кнопки найден: "Построение роад-мапы"');
      }
      
      // Проверяем функцию onclick
      const onclickMatch = pageResponse.data.match(/id="roadmapBtn"[^>]*onclick="([^"]*)"/);
      if (onclickMatch) {
        console.log('   - Onclick функция:', onclickMatch[1]);
      }
    } else {
      console.log('❌ Кнопка roadmapBtn НЕ найдена в HTML');
    }

    console.log('\n🎉 ТЕСТ ЗАВЕРШЕН!');
    console.log('\n📋 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Обновите страницу (F5)');
    console.log('   5. Прокрутите вниз до секции "Выбранная роль"');
    console.log('   6. Ищите зеленую кнопку "Построение роад-мапы(курсы)"');
    console.log('   7. Кнопка должна быть видна, если роль выбрана');
    console.log('   8. Нажмите на кнопку для тестирования webhook');
    console.log('   9. Если кнопка не видна, откройте консоль (F12) и проверьте логи');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testFinalButton().catch(console.error);
