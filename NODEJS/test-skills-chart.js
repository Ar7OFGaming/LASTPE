// Тестируем отображение гистограмм навыков
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testSkillsChart() {
  console.log('📊 Тестируем отображение гистограмм навыков...\n');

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
    console.log('   - Email:', profileResponse.data.employeeEmail);
    
    // 3. Проверяем структуру данных о навыках
    console.log('\n3️⃣ Проверка данных о навыках');
    const profileData = profileResponse.data.profileData;
    
    if (profileData) {
      console.log('✅ profileData найден');
      console.log('   - Keys:', Object.keys(profileData));
      
      if (profileData.hard_skills) {
        console.log('   - Hard skills count:', profileData.hard_skills.length);
        console.log('   - Hard skills:', profileData.hard_skills.map(s => s.skill_name));
      } else {
        console.log('   - Hard skills: НЕ НАЙДЕНЫ');
      }
      
      if (profileData.meta_skills) {
        console.log('   - Meta skills count:', profileData.meta_skills.length);
        console.log('   - Meta skills:', profileData.meta_skills.map(s => s.skill_name));
      } else {
        console.log('   - Meta skills: НЕ НАЙДЕНЫ');
      }
      
      // 4. Проверяем данные для гистограммы
      console.log('\n4️⃣ Проверка данных для гистограммы');
      const allSkills = [...(profileData.hard_skills || []), ...(profileData.meta_skills || [])];
      
      if (allSkills.length > 0) {
        console.log('✅ Навыки найдены для гистограммы');
        console.log('   - Total skills:', allSkills.length);
        
        allSkills.forEach((skill, index) => {
          console.log(`   ${index + 1}. ${skill.skill_name}: ${skill.display_score} (${skill.category})`);
        });
        
        // Проверяем, что есть display_score
        const skillsWithScore = allSkills.filter(s => s.display_score !== undefined);
        console.log(`   - Skills with display_score: ${skillsWithScore.length}/${allSkills.length}`);
        
        if (skillsWithScore.length > 0) {
          console.log('✅ Данные готовы для отображения гистограммы');
        } else {
          console.log('❌ Нет display_score для отображения');
        }
      } else {
        console.log('❌ Нет навыков для отображения гистограммы');
      }
    } else {
      console.log('❌ profileData не найден');
    }

    console.log('\n🎯 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Нажмите "Создать мой AI-профиль"');
    console.log('   5. Проверьте, что отображаются гистограммы навыков');
    console.log('   6. Проверьте консоль браузера для отладочной информации');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testSkillsChart().catch(console.error);
