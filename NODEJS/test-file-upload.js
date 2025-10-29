// Тестируем загрузку файлов и анализ компетенций
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:8052/api';

async function testFileUpload() {
  console.log('📁 Тестируем загрузку файлов и анализ компетенций...\n');

  try {
    // 1. Авторизация
    console.log('1️⃣ Авторизация');
    const authResponse = await axios.post(`${BASE_URL}/auth/login/activation-code`, {
      activationCode: 'TEST123'
    });
    
    console.log('✅ Авторизация успешна:', authResponse.data.user.email);
    const token = authResponse.data.token;

    // 2. Создаем тестовый файл
    console.log('\n2️⃣ Создание тестового файла');
    const testContent = `
# Резюме разработчика

## Опыт работы
- 5 лет разработки на C++
- 3 года работы с алгоритмами
- 2 года руководства командой

## Навыки
- C++ Programming: Expert
- Algorithm Design: Advanced
- Problem Solving: Expert
- Communication: Intermediate
    `;
    
    const testFilePath = path.join(__dirname, 'test-resume.txt');
    fs.writeFileSync(testFilePath, testContent);
    console.log('✅ Тестовый файл создан:', testFilePath);

    // 3. Тестируем загрузку файла
    console.log('\n3️⃣ Тестирование загрузки файла');
    
    const formData = new FormData();
    formData.append('files', fs.createReadStream(testFilePath));
    formData.append('userEmail', 'test@example.com');
    formData.append('userName', 'Test User');
    formData.append('companyName', 'Test Company');
    formData.append('profileData', JSON.stringify({
      careerGoals: 'Стать senior разработчиком',
      currentSkills: ['C++', 'Algorithms'],
      desiredSkills: ['Leadership', 'Architecture']
    }));

    const uploadResponse = await axios.post(`${BASE_URL}/profile/analyze-competencies`, formData, {
      headers: {
        ...formData.getHeaders(),
        'Authorization': `Bearer ${token}`
      },
      timeout: 30000 // 30 секунд таймаут
    });

    console.log('✅ Файл загружен успешно');
    console.log('   - Status:', uploadResponse.status);
    console.log('   - Response:', uploadResponse.data);

    // 4. Очистка
    console.log('\n4️⃣ Очистка');
    fs.unlinkSync(testFilePath);
    console.log('✅ Тестовый файл удален');

    console.log('\n🎉 ТЕСТ ЗАГРУЗКИ ФАЙЛОВ ПРОЙДЕН УСПЕШНО!');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
    
    // Очистка в случае ошибки
    const testFilePath = path.join(__dirname, 'test-resume.txt');
    if (fs.existsSync(testFilePath)) {
      fs.unlinkSync(testFilePath);
      console.log('✅ Тестовый файл удален после ошибки');
    }
  }
}

testFileUpload().catch(console.error);
