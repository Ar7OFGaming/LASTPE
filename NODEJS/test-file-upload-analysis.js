// Тестируем загрузку файлов и анализ компетенций
const axios = require('axios');

const BASE_URL = 'http://localhost:8052';

async function testFileUploadAnalysis() {
  console.log('📁 Тестируем загрузку файлов и анализ компетенций...\n');

  try {
    // 1. Проверяем доступность страницы
    console.log('1️⃣ Проверка доступности страницы');
    const pageResponse = await axios.get(`${BASE_URL}/profile`);
    
    if (pageResponse.status === 200) {
      console.log('✅ Страница профиля доступна');
      
      // Проверяем наличие элементов для загрузки файлов
      const pageContent = pageResponse.data;
      
      const hasQuickFileInput = pageContent.includes('quickFileInput');
      const hasQuickUploadBtn = pageContent.includes('quickUploadAndAnalyze()');
      const hasAnalyzeCompetencies = pageContent.includes('analyzeCompetencies');
      const hasUploadFiles = pageContent.includes('uploadFiles');
      
      console.log('📋 Проверка элементов загрузки файлов:');
      console.log('   - quickFileInput:', hasQuickFileInput ? '✅' : '❌');
      console.log('   - Кнопка quickUploadAndAnalyze():', hasQuickUploadBtn ? '✅' : '❌');
      console.log('   - Функция analyzeCompetencies:', hasAnalyzeCompetencies ? '✅' : '❌');
      console.log('   - Функция uploadFiles:', hasUploadFiles ? '✅' : '❌');
      
      // Проверяем наличие API endpoints
      const hasAnalyzeEndpoint = pageContent.includes('/api/profile/analyze-competencies');
      const hasUploadEndpoint = pageContent.includes('/api/files/upload');
      
      console.log('\n📋 Проверка API endpoints:');
      console.log('   - /api/profile/analyze-competencies:', hasAnalyzeEndpoint ? '✅' : '❌');
      console.log('   - /api/files/upload:', hasUploadEndpoint ? '✅' : '❌');
      
    } else {
      console.log('❌ Страница недоступна:', pageResponse.status);
    }

    console.log('\n🎉 ТЕСТ ЗАГРУЗКИ ФАЙЛОВ ЗАВЕРШЕН!');
    console.log('\n📋 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Перейдите на вкладку "Файлы"');
    console.log('   5. Выберите файлы в поле "Выберите файлы"');
    console.log('   6. Нажмите "Загрузить и проанализировать"');
    console.log('   7. Проверьте, что файлы загружаются и отправляются на анализ');
    console.log('   8. Откройте консоль (F12) для просмотра логов');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testFileUploadAnalysis().catch(console.error);
