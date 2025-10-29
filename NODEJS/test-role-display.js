// Тестируем отображение роли в профиле
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testRoleDisplay() {
  console.log('🧪 Тестируем отображение роли в профиле...\n');

  try {
    // 1. Авторизуемся
    console.log('1️⃣ Авторизация');
    const authResponse = await axios.post(`${BASE_URL}/auth/login/activation-code`, {
      activationCode: 'TEST123'
    });
    
    console.log('✅ Авторизация успешна:', authResponse.data.user.email);
    const token = authResponse.data.token;

    // 2. Получаем профиль
    console.log('\n2️⃣ Получение профиля');
    const profileResponse = await axios.get(`${BASE_URL}/profiles/search?email=test@example.com`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Профиль получен:');
    console.log('   - User ID:', profileResponse.data.userId);
    console.log('   - Email:', profileResponse.data.employeeEmail);
    console.log('   - Selected Role:', profileResponse.data.selectedRole);

    // 3. Получаем список ролей
    console.log('\n3️⃣ Получение списка ролей');
    const rolesResponse = await axios.get(`${BASE_URL}/job-roles`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Роли получены:', rolesResponse.data.count, 'ролей');
    const firstRole = rolesResponse.data.data[0];
    console.log('   - Первая роль:', firstRole.title);

    // 4. Назначаем роль
    console.log('\n4️⃣ Назначение роли');
    const assignResponse = await axios.post(`${BASE_URL}/profiles/assign-job-role-flexible`, {
      jobRoleId: firstRole.id,
      email: 'test@example.com'
    }, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Роль назначена:', assignResponse.data.message);

    // 5. Проверяем обновленный профиль
    console.log('\n5️⃣ Проверка обновленного профиля');
    const updatedProfileResponse = await axios.get(`${BASE_URL}/profiles/search?email=test@example.com`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Обновленный профиль:');
    console.log('   - Selected Role:', updatedProfileResponse.data.selectedRole);
    if (updatedProfileResponse.data.selectedRole) {
      console.log('   - Role Title:', updatedProfileResponse.data.selectedRole.title);
      console.log('   - Role Description:', updatedProfileResponse.data.selectedRole.description);
    }

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testRoleDisplay().catch(console.error);
