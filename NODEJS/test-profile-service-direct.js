// Тестируем ProfileService напрямую
const ProfileService = require('./services/ProfileService');

async function testProfileServiceDirect() {
  console.log('🧪 Тестируем ProfileService напрямую...\n');

  try {
    // Тестируем findProfileByEmail
    console.log('1️⃣ Тестируем findProfileByEmail');
    const profile = await ProfileService.findProfileByEmail('test@example.com');
    
    console.log('✅ Профиль получен');
    console.log('   - User ID:', profile.userId);
    console.log('   - Email:', profile.employeeEmail);
    console.log('   - ProfileData keys:', Object.keys(profile.profileData || {}));
    
    if (profile.profileData) {
      console.log('   - Hard skills:', profile.profileData.hard_skills?.length || 0);
      console.log('   - Meta skills:', profile.profileData.meta_skills?.length || 0);
      
      if (profile.profileData.hard_skills && profile.profileData.hard_skills.length > 0) {
        console.log('   - Hard skills names:', profile.profileData.hard_skills.map(s => s.skill_name));
      }
      
      if (profile.profileData.meta_skills && profile.profileData.meta_skills.length > 0) {
        console.log('   - Meta skills names:', profile.profileData.meta_skills.map(s => s.skill_name));
      }
    }

  } catch (error) {
    console.log('❌ Ошибка:', error.message);
  }
}

testProfileServiceDirect().catch(console.error);
