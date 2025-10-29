// Проверяем роль в профиле
const { query } = require('./config/postgres');

async function checkProfileRole() {
  console.log('🔍 Проверяем роль в профиле...\n');

  try {
    // Находим профиль пользователя test@example.com
    const userResult = await query(
      'SELECT id FROM users WHERE email = $1',
      ['test@example.com']
    );

    if (userResult.data.length === 0) {
      console.log('❌ Пользователь не найден');
      return;
    }

    const userId = userResult.data[0].id;
    console.log('👤 User ID:', userId);

    // Получаем профиль
    const profileResult = await query(
      'SELECT * FROM profiles WHERE user_id = $1',
      [userId]
    );

    if (profileResult.data.length === 0) {
      console.log('❌ Профиль не найден');
      return;
    }

    const profile = profileResult.data[0];
    console.log('📊 Профиль:');
    console.log('   - User ID:', profile.user_id);
    console.log('   - Role ID:', profile.role);
    console.log('   - Company ID:', profile.company_id);

    // Если есть роль, получаем её детали
    if (profile.role) {
      const roleResult = await query(
        'SELECT * FROM job_roles WHERE id = $1',
        [profile.role]
      );

      if (roleResult.data.length > 0) {
        const role = roleResult.data[0];
        console.log('🎯 Роль:');
        console.log('   - ID:', role.id);
        console.log('   - Title:', role.title);
        console.log('   - Description:', role.description);
        console.log('   - Type:', role.role_type);
      } else {
        console.log('❌ Роль не найдена в job_roles');
      }
    } else {
      console.log('⚠️  Роль не назначена в профиле');
    }

  } catch (err) {
    console.log('❌ Исключение:', err.message);
  }
}

checkProfileRole().catch(console.error);
