// Тестируем отображение роли в браузере с отладкой
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testBrowserDebug() {
  console.log('🌐 Тестируем отображение роли в браузере с отладкой...\n');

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
    
    console.log('✅ Профиль получен:');
    console.log('   - User ID:', profileResponse.data.userId);
    console.log('   - Selected Role:', profileResponse.data.selectedRole);

    // 3. Получаем список ролей
    console.log('\n3️⃣ Получение списка ролей');
    const rolesResponse = await axios.get(`${BASE_URL}/job-roles`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    console.log('✅ Роли получены:', rolesResponse.data.count, 'ролей');
    const roles = rolesResponse.data.data;
    
    // Показываем первые 3 роли
    console.log('\n📋 Первые 3 роли:');
    roles.slice(0, 3).forEach((role, index) => {
      console.log(`   ${index + 1}. ${role.title} (${role.roleType})`);
    });

    // 4. Назначаем новую роль
    console.log('\n4️⃣ Назначение новой роли');
    const newRole = roles[1]; // Берем вторую роль
    
    const assignResponse = await axios.post(`${BASE_URL}/profiles/assign-job-role-flexible`, {
      jobRoleId: newRole.id,
      email: 'test@example.com'
    }, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    console.log('✅ Роль назначена:', assignResponse.data.message);

    // 5. Проверяем обновленный профиль
    console.log('\n5️⃣ Проверка обновленного профиля');
    const updatedProfileResponse = await axios.get(`${BASE_URL}/profiles/search?email=test@example.com`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    console.log('✅ Обновленный профиль:');
    console.log('   - Selected Role:', updatedProfileResponse.data.selectedRole);
    if (updatedProfileResponse.data.selectedRole) {
      console.log('   - Role Title:', updatedProfileResponse.data.selectedRole.title);
      console.log('   - Role Description:', updatedProfileResponse.data.selectedRole.description);
    }

    console.log('\n🎯 ИНСТРУКЦИЯ ДЛЯ ПРОВЕРКИ В БРАУЗЕРЕ:');
    console.log('   1. Откройте браузер');
    console.log('   2. Перейдите на http://localhost:8052/profile');
    console.log('   3. Войдите с кодом активации: TEST123');
    console.log('   4. Откройте консоль разработчика (F12)');
    console.log('   5. Проверьте логи в консоли при загрузке страницы');
    console.log('   6. Нажмите "Выбрать роль из списка"');
    console.log('   7. Выберите любую роль и проверьте логи в консоли');
    console.log('   8. Проверьте, что роль отображается в секции "Карьерные цели"');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testBrowserDebug().catch(console.error);
