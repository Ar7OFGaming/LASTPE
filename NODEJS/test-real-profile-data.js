// Тестируем использование реальных данных профиля
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testRealProfileData() {
  console.log('📊 Тестируем использование реальных данных профиля...\n');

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
    
    // 3. Проверяем данные о навыках
    console.log('\n3️⃣ Проверка данных о навыках');
    const profileData = profileResponse.data.profileData;
    
    if (profileData) {
      console.log('✅ profileData найден');
      console.log('   - Keys:', Object.keys(profileData));
      
      const allSkills = [...(profileData.hard_skills || []), ...(profileData.meta_skills || [])];
      
      console.log('   - Hard skills:', profileData.hard_skills?.length || 0);
      console.log('   - Meta skills:', profileData.meta_skills?.length || 0);
      console.log('   - Total skills:', allSkills.length);
      
      if (allSkills.length > 0) {
        console.log('✅ Навыки найдены для гистограммы');
        console.log('\n📋 Hard Skills:');
        profileData.hard_skills?.forEach((skill, index) => {
          console.log(`   ${index + 1}. ${skill.skill_name}: ${skill.display_score} (${skill.category})`);
          console.log(`      - Impact Score: ${skill.impact_score}`);
          console.log(`      - Mastery Score: ${skill.mastery_score}`);
          console.log(`      - Recency Score: ${skill.recency_score}`);
        });
        
        console.log('\n📋 Meta Skills:');
        profileData.meta_skills?.forEach((skill, index) => {
          console.log(`   ${index + 1}. ${skill.skill_name}: ${skill.display_score} (${skill.category})`);
          console.log(`      - Impact Score: ${skill.impact_score}`);
          console.log(`      - Mastery Score: ${skill.mastery_score}`);
          console.log(`      - Recency Score: ${skill.recency_score}`);
        });
        
        // Проверяем, что есть display_score
        const skillsWithScore = allSkills.filter(s => s.display_score !== undefined);
        console.log(`\n📊 Skills with display_score: ${skillsWithScore.length}/${allSkills.length}`);
        
        if (skillsWithScore.length > 0) {
          console.log('✅ Данные готовы для отображения гистограммы');
          
          // Показываем диапазон значений
          const scores = allSkills.map(s => s.display_score).filter(s => s !== undefined);
          if (scores.length > 0) {
            const minScore = Math.min(...scores);
            const maxScore = Math.max(...scores);
            console.log(`   - Score range: ${minScore} - ${maxScore}`);
          }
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
    console.log('   5. Проверьте, что отображаются гистограммы с реальными данными');
    console.log('   6. Откройте консоль (F12) для просмотра логов');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testRealProfileData().catch(console.error);
