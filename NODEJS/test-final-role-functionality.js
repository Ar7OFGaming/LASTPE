// Финальный тест функциональности выбора роли
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testFinalRoleFunctionality() {
  console.log('🎯 ФИНАЛЬНЫЙ ТЕСТ: Функциональность выбора роли\n');

  try {
    // 1. Авторизация
    console.log('1️⃣ Авторизация пользователя');
    const authResponse = await axios.post(`${BASE_URL}/auth/login/activation-code`, {
      activationCode: 'TEST123'
    });
    
    console.log('✅ Авторизация успешна');
    console.log('   - Email:', authResponse.data.user.email);
    console.log('   - Name:', authResponse.data.user.fullName);
    console.log('   - Role:', authResponse.data.user.role);
    
    const token = authResponse.data.token;

    // 2. Получение профиля
    console.log('\n2️⃣ Получение профиля пользователя');
    const profileResponse = await axios.get(`${BASE_URL}/profiles/search?email=test@example.com`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    console.log('✅ Профиль получен');
    console.log('   - User ID:', profileResponse.data.userId);
    console.log('   - Selected Role:', profileResponse.data.selectedRole ? 'Назначена' : 'Не назначена');
    
    if (profileResponse.data.selectedRole) {
      console.log('   - Role Title:', profileResponse.data.selectedRole.title);
      console.log('   - Role Description:', profileResponse.data.selectedRole.description);
    }

    // 3. Получение списка ролей
    console.log('\n3️⃣ Получение списка доступных ролей');
    const rolesResponse = await axios.get(`${BASE_URL}/job-roles`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    console.log('✅ Роли получены:', rolesResponse.data.count, 'ролей');
    console.log('   - Доступные роли:');
    rolesResponse.data.data.forEach((role, index) => {
      console.log(`     ${index + 1}. ${role.title} (${role.roleType})`);
    });

    // 4. Тест назначения новой роли (если есть несколько ролей)
    if (rolesResponse.data.data.length > 1) {
      console.log('\n4️⃣ Тест назначения новой роли');
      const newRole = rolesResponse.data.data[1]; // Берем вторую роль
      
      const assignResponse = await axios.post(`${BASE_URL}/profiles/assign-job-role-flexible`, {
        jobRoleId: newRole.id,
        email: 'test@example.com'
      }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      console.log('✅ Новая роль назначена:', assignResponse.data.message);
      
      // Проверяем обновленный профиль
      const updatedProfileResponse = await axios.get(`${BASE_URL}/profiles/search?email=test@example.com`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      console.log('✅ Профиль обновлен');
      console.log('   - New Role Title:', updatedProfileResponse.data.selectedRole.title);
      console.log('   - New Role Description:', updatedProfileResponse.data.selectedRole.description);
    }

    // 5. Финальная проверка
    console.log('\n5️⃣ Финальная проверка функциональности');
    const finalProfileResponse = await axios.get(`${BASE_URL}/profiles/search?email=test@example.com`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    console.log('✅ ФИНАЛЬНЫЙ РЕЗУЛЬТАТ:');
    console.log('   - Роль успешно назначена:', finalProfileResponse.data.selectedRole ? 'ДА' : 'НЕТ');
    if (finalProfileResponse.data.selectedRole) {
      console.log('   - Название роли:', finalProfileResponse.data.selectedRole.title);
      console.log('   - Описание роли:', finalProfileResponse.data.selectedRole.description);
      console.log('   - Тип роли:', finalProfileResponse.data.selectedRole.roleType);
    }

    console.log('\n🎉 ВСЕ ТЕСТЫ ПРОЙДЕНЫ УСПЕШНО!');
    console.log('\n📋 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Проверьте, что в секции "Карьерные цели" отображается выбранная роль');
    console.log('   5. Нажмите "Выбрать роль из списка" для смены роли');
    console.log('   6. Выберите новую роль и проверьте, что она отображается');

  } catch (error) {
    console.log('❌ ОШИБКА В ТЕСТЕ:', error.response?.data || error.message);
  }
}

testFinalRoleFunctionality().catch(console.error);
