// Финальный тест гистограмм навыков
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testSkillsChartFinal() {
  console.log('📊 ФИНАЛЬНЫЙ ТЕСТ ГИСТОГРАММ НАВЫКОВ\n');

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
    const profileData = profileResponse.data;
    
    if (profileData.profileData) {
      console.log('✅ profileData найден');
      console.log('   - Keys:', Object.keys(profileData.profileData));
      
      const skillsData = profileData.profileData;
      const allSkills = [...(skillsData.hard_skills || []), ...(skillsData.meta_skills || [])];
      
      console.log('   - Hard skills:', skillsData.hard_skills?.length || 0);
      console.log('   - Meta skills:', skillsData.meta_skills?.length || 0);
      console.log('   - Total skills:', allSkills.length);
      
      if (allSkills.length > 0) {
        console.log('✅ Навыки найдены для гистограммы');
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
    console.log('   5. Откройте консоль разработчика (F12)');
    console.log('   6. Проверьте логи в консоли');
    console.log('   7. Проверьте, что отображаются гистограммы навыков');
    console.log('   8. Если гистограммы не отображаются, проверьте сообщения об ошибках в консоли');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testSkillsChartFinal().catch(console.error);
