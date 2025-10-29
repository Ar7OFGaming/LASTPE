// Проверяем, есть ли в базе профили с реальными данными о навыках
const { query } = require('./config/postgres');

async function checkRealProfiles() {
  console.log('🔍 Проверяем профили с реальными данными о навыках...\n');

  try {
    // Получаем все профили
    const result = await query('SELECT user_id, profile_data FROM profiles ORDER BY last_updated DESC LIMIT 10');
    
    if (result.error) {
      console.log('❌ Ошибка получения профилей:', result.error.message);
      return;
    }

    console.log(`📊 Найдено профилей: ${result.data.length}`);
    
    result.data.forEach((profile, index) => {
      console.log(`\n${index + 1}. User ID: ${profile.user_id}`);
      
      if (profile.profile_data) {
        const profileData = profile.profile_data;
        console.log('   - Keys:', Object.keys(profileData));
        
        if (profileData.hard_skills) {
          console.log(`   - Hard skills: ${profileData.hard_skills.length}`);
          profileData.hard_skills.forEach(skill => {
            console.log(`     * ${skill.skill_name}: ${skill.display_score} (${skill.category})`);
          });
        } else {
          console.log('   - Hard skills: НЕТ');
        }
        
        if (profileData.meta_skills) {
          console.log(`   - Meta skills: ${profileData.meta_skills.length}`);
          profileData.meta_skills.forEach(skill => {
            console.log(`     * ${skill.skill_name}: ${skill.display_score} (${skill.category})`);
          });
        } else {
          console.log('   - Meta skills: НЕТ');
        }
        
        if (profileData.summary) {
          console.log('   - Summary:', profileData.summary.title || 'Нет заголовка');
        }
      } else {
        console.log('   - profile_data: НЕТ');
      }
    });

  } catch (err) {
    console.log('❌ Исключение:', err.message);
  }
}

checkRealProfiles().catch(console.error);
