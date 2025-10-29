// Вставка тестового пользователя через PostgreSQL
const { query, insertUser } = require('./config/postgres');

async function insertTestUser() {
  console.log('📊 Вставляем тестового пользователя через PostgreSQL...');

  const testUser = {
    email: 'test@example.com',
    full_name: 'Test User',
    activation_code: 'TEST123',
    status: 'invited'
  };

  try {
    // Удаляем существующего пользователя с таким же кодом
    await query('DELETE FROM users WHERE activation_code = $1', ['TEST123']);

    // Вставляем нового пользователя
    const { data, error } = await insertUser(testUser);

    if (error) {
      console.log('❌ Ошибка вставки:', error.message);
      console.log('💡 Проверьте подключение к PostgreSQL');
    } else {
      console.log('✅ Пользователь вставлен:');
      console.log('📧 Email:', data.email);
      console.log('👤 Имя:', data.full_name);
      console.log('🔑 Код активации:', data.activation_code);
      console.log('📊 Статус:', data.status);
    }
  } catch (err) {
    console.log('❌ Исключение:', err.message);
  }
}

insertTestUser().catch(console.error);