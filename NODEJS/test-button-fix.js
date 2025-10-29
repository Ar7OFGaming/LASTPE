// Тестируем исправление кнопки роад-мапы
const axios = require('axios');

const BASE_URL = 'http://localhost:8052';

async function testButtonFix() {
  console.log('🔧 Тестируем исправление кнопки роад-мапы...\n');

  try {
    // 1. Проверяем доступность страницы
    console.log('1️⃣ Проверка доступности страницы');
    const pageResponse = await axios.get(`${BASE_URL}/profile`);
    
    if (pageResponse.status === 200) {
      console.log('✅ Страница профиля доступна');
      
      // Проверяем наличие кнопки с правильными стилями
      const pageContent = pageResponse.data;
      
      const hasInlineBlock = pageContent.includes('display: inline-block !important');
      const hasCursorPointer = pageContent.includes('cursor: pointer !important');
      const hasOpacity = pageContent.includes('opacity: 1 !important');
      const hasOnclick = pageContent.includes('onclick="buildRoadmap()"');
      
      console.log('📋 Проверка стилей кнопки:');
      console.log('   - display: inline-block !important:', hasInlineBlock ? '✅' : '❌');
      console.log('   - cursor: pointer !important:', hasCursorPointer ? '✅' : '❌');
      console.log('   - opacity: 1 !important:', hasOpacity ? '✅' : '❌');
      console.log('   - onclick="buildRoadmap()":', hasOnclick ? '✅' : '❌');
      
      // Проверяем наличие JavaScript активации
      const hasForceActivation = pageContent.includes('ПРИНУДИТЕЛЬНО АКТИВИРУЕМ КНОПКУ');
      const hasPointerEvents = pageContent.includes('pointerEvents');
      const hasSetTimeout = pageContent.includes('setTimeout');
      
      console.log('\n📋 Проверка JavaScript активации:');
      console.log('   - Принудительная активация:', hasForceActivation ? '✅' : '❌');
      console.log('   - pointerEvents:', hasPointerEvents ? '✅' : '❌');
      console.log('   - setTimeout проверка:', hasSetTimeout ? '✅' : '❌');
      
    } else {
      console.log('❌ Страница недоступна:', pageResponse.status);
    }

    console.log('\n🎉 ТЕСТ ИСПРАВЛЕНИЯ КНОПКИ ЗАВЕРШЕН!');
    console.log('\n📋 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Перейдите на вкладку "Карьера"');
    console.log('   5. Кнопка "Построить роад-мапу курсов" должна быть ВИДИМА и КЛИКАБЕЛЬНА');
    console.log('   6. Нажмите на кнопку - должен появиться индикатор загрузки');
    console.log('   7. Откройте консоль (F12) для просмотра логов активации');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testButtonFix().catch(console.error);
