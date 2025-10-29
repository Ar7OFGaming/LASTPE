// Тестируем кнопки роад-мапы в обеих вкладках
const axios = require('axios');

const BASE_URL = 'http://localhost:8052';

async function testRoadmapButtons() {
  console.log('🗺️ Тестируем кнопки роад-мапы...\n');

  try {
    // 1. Проверяем доступность страницы
    console.log('1️⃣ Проверка доступности страницы');
    const pageResponse = await axios.get(`${BASE_URL}/profile`);
    
    if (pageResponse.status === 200) {
      console.log('✅ Страница профиля доступна');
      
      // Проверяем наличие кнопок роад-мапы
      const pageContent = pageResponse.data;
      
      const hasRoadmapBtnOverview = pageContent.includes('roadmapBtn');
      const hasRoadmapBtnCareer = pageContent.includes('roadmapBtnCareer');
      const hasRoadmapFunction = pageContent.includes('buildRoadmap()');
      const hasRoadmapCareerMessage = pageContent.includes('roadmapCareerMessage');
      
      console.log('📋 Проверка кнопок роад-мапы:');
      console.log('   - Кнопка в обзоре (roadmapBtn):', hasRoadmapBtnOverview ? '✅' : '❌');
      console.log('   - Кнопка в карьере (roadmapBtnCareer):', hasRoadmapBtnCareer ? '✅' : '❌');
      console.log('   - Функция buildRoadmap():', hasRoadmapFunction ? '✅' : '❌');
      console.log('   - Сообщение в карьере:', hasRoadmapCareerMessage ? '✅' : '❌');
      
      // Проверяем HTML структуру кнопок
      const hasRoadmapCardCareer = pageContent.includes('Построение роад-мапы курсов');
      const hasRoadmapIcon = pageContent.includes('fas fa-route');
      const hasRoadmapOnclick = pageContent.includes('onclick="buildRoadmap()"');
      
      console.log('\n📋 Проверка HTML структуры:');
      console.log('   - Карточка роад-мапы в карьере:', hasRoadmapCardCareer ? '✅' : '❌');
      console.log('   - Иконка роад-мапы:', hasRoadmapIcon ? '✅' : '❌');
      console.log('   - Onclick обработчик:', hasRoadmapOnclick ? '✅' : '❌');
      
    } else {
      console.log('❌ Страница недоступна:', pageResponse.status);
    }

    console.log('\n🎉 ТЕСТ КНОПОК РОАД-МАПЫ ЗАВЕРШЕН!');
    console.log('\n📋 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Выберите роль в разделе "Обзор"');
    console.log('   5. Проверьте кнопку роад-мапы в "Обзоре" - должна быть кликабельна');
    console.log('   6. Перейдите на вкладку "Карьера"');
    console.log('   7. Проверьте кнопку роад-мапы в "Карьере" - должна быть кликабельна');
    console.log('   8. Если роль не выбрана, в карьере должно быть сообщение');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testRoadmapButtons().catch(console.error);
