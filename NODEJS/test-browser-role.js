// Тестируем отображение роли в браузере
const axios = require('axios');

const BASE_URL = 'http://localhost:8052/api';

async function testBrowserRole() {
  console.log('🌐 Тестируем отображение роли в браузере...\n');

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
    const roles = rolesResponse.data.data;
    
    // Показываем все доступные роли
    console.log('\n📋 Доступные роли:');
    roles.forEach((role, index) => {
      console.log(`   ${index + 1}. ${role.title} (${role.roleType})`);
    });

    // 4. Назначаем роль (если еще не назначена)
    if (!profileResponse.data.selectedRole) {
      console.log('\n4️⃣ Назначение роли');
      const firstRole = roles[0];
      const assignResponse = await axios.post(`${BASE_URL}/profiles/assign-job-role-flexible`, {
        jobRoleId: firstRole.id,
        email: 'test@example.com'
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      console.log('✅ Роль назначена:', assignResponse.data.message);
    } else {
      console.log('\n4️⃣ Роль уже назначена:', profileResponse.data.selectedRole.title);
    }

    // 5. Проверяем финальный профиль
    console.log('\n5️⃣ Финальная проверка профиля');
    const finalProfileResponse = await axios.get(`${BASE_URL}/profiles/search?email=test@example.com`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Финальный профиль:');
    console.log('   - Selected Role:', finalProfileResponse.data.selectedRole);
    if (finalProfileResponse.data.selectedRole) {
      console.log('   - Role Title:', finalProfileResponse.data.selectedRole.title);
      console.log('   - Role Description:', finalProfileResponse.data.selectedRole.description);
      console.log('   - Role Type:', finalProfileResponse.data.selectedRole.roleType);
    }

    console.log('\n🎯 Теперь откройте браузер и перейдите на http://localhost:8052/profile');
    console.log('   Войдите с кодом активации: TEST123');
    console.log('   Проверьте, что роль отображается в секции "Карьерные цели"');

  } catch (error) {
    console.log('❌ Ошибка:', error.response?.data || error.message);
  }
}

testBrowserRole().catch(console.error);
