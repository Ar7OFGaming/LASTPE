// Тестируем компактный интерфейс с вкладками
const axios = require('axios');

const BASE_URL = 'http://localhost:8052';

async function testCompactUI() {
  console.log('🎨 Тестируем компактный интерфейс с вкладками...\n');

  try {
    // 1. Проверяем доступность страницы
    console.log('1️⃣ Проверка доступности страницы');
    const pageResponse = await axios.get(`${BASE_URL}/profile`);
    
    if (pageResponse.status === 200) {
      console.log('✅ Страница профиля доступна');
      
      // Проверяем наличие вкладок
      const pageContent = pageResponse.data;
      
      const hasTabs = pageContent.includes('profileTabs');
      const hasOverviewTab = pageContent.includes('overview-tab');
      const hasCareerTab = pageContent.includes('career-tab');
      const hasFilesTab = pageContent.includes('files-tab');
      const hasAiProfileTab = pageContent.includes('ai-profile-tab');
      
      console.log('📋 Проверка вкладок:');
      console.log('   - Навигация по вкладкам:', hasTabs ? '✅' : '❌');
      console.log('   - Вкладка "Обзор":', hasOverviewTab ? '✅' : '❌');
      console.log('   - Вкладка "Карьера":', hasCareerTab ? '✅' : '❌');
      console.log('   - Вкладка "Файлы":', hasFilesTab ? '✅' : '❌');
      console.log('   - Вкладка "AI-профиль":', hasAiProfileTab ? '✅' : '❌');
      
      // Проверяем наличие карточек
      const hasCards = pageContent.includes('card');
      const hasSelectedRoleCard = pageContent.includes('selectedRoleCard');
      const hasSkillsChartCard = pageContent.includes('skillsChartCard');
      const hasAiProfileCard = pageContent.includes('aiProfileCard');
      
      console.log('\n📋 Проверка карточек:');
      console.log('   - Карточки Bootstrap:', hasCards ? '✅' : '❌');
      console.log('   - Карточка выбранной роли:', hasSelectedRoleCard ? '✅' : '❌');
      console.log('   - Карточка графика навыков:', hasSkillsChartCard ? '✅' : '❌');
      console.log('   - Карточка AI-профиля:', hasAiProfileCard ? '✅' : '❌');
      
      // Проверяем наличие кнопок
      const hasQuickActions = pageContent.includes('Быстрые действия');
      const hasRoadmapBtn = pageContent.includes('roadmapBtn');
      const hasBuildProfileBtn = pageContent.includes('buildProfileBtn');
      
      console.log('\n📋 Проверка кнопок:');
      console.log('   - Секция быстрых действий:', hasQuickActions ? '✅' : '❌');
      console.log('   - Кнопка роад-мапы:', hasRoadmapBtn ? '✅' : '❌');
      console.log('   - Кнопка создания AI-профиля:', hasBuildProfileBtn ? '✅' : '❌');
      
    } else {
      console.log('❌ Страница недоступна:', pageResponse.status);
    }

    console.log('\n🎉 ТЕСТ КОМПАКТНОГО ИНТЕРФЕЙСА ЗАВЕРШЕН!');
    console.log('\n📋 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Проверьте вкладки: Обзор, Карьера, Файлы, AI-профиль');
    console.log('   5. Убедитесь, что вся информация отображается в компактном виде');
    console.log('   6. Проверьте, что кнопки работают и переключают вкладки');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testCompactUI().catch(console.error);
