// Тестируем ProfileService напрямую
const ProfileService = require('./services/ProfileService');

async function testProfileService() {
  console.log('🧪 Тестируем ProfileService напрямую...\n');

  try {
    console.log('1️⃣ Тест: Создание профиля сотрудника');
    const result = await ProfileService.createEmployeeProfile({
      employeeEmail: 'test@example.com',
      employeeName: 'Test User',
      currentPosition: 'Developer',
      currentSkills: 'JavaScript, Node.js',
      currentResponsibilities: 'Backend development',
      desiredPosition: 'Senior Developer',
      desiredSkills: 'React, TypeScript',
      careerGoals: 'Become a tech lead'
    });
    
    console.log('✅ Профиль создан:', result);

  } catch (error) {
    console.log('❌ Ошибка создания профиля:', error.message);
    console.error(error);
  }
}

testProfileService().catch(console.error);
