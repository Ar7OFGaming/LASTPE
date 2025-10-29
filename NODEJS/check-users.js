// Проверяем пользователей в Supabase
const { query } = require('./config/postgres');

async function checkUsers() {
  console.log('🔍 Проверяем пользователей в Supabase...\n');

  try {
    // Получаем всех пользователей
    const result = await query('SELECT id, email, full_name, activation_code, status FROM users ORDER BY created_at DESC LIMIT 10');
    
    if (result.error) {
      console.log('❌ Ошибка запроса:', result.error.message);
      return;
    }

    console.log('📊 Найдено пользователей:', result.data.length);
    console.log('');

    result.data.forEach((user, index) => {
      console.log(`${index + 1}. 👤 ${user.full_name}`);
      console.log(`   📧 Email: ${user.email}`);
      console.log(`   🔑 Код: ${user.activation_code}`);
      console.log(`   📊 Статус: ${user.status}`);
      console.log(`   🆔 ID: ${user.id}`);
      console.log('');
    });

    // Проверяем конкретный код
    const testCode = 'TEST123';
    console.log(`🔍 Проверяем код активации: ${testCode}`);
    
    const testResult = await query('SELECT * FROM users WHERE activation_code = $1', [testCode]);
    
    if (testResult.error) {
      console.log('❌ Ошибка поиска:', testResult.error.message);
    } else if (testResult.data.length === 0) {
      console.log('❌ Пользователь с таким кодом не найден');
    } else {
      console.log('✅ Пользователь найден:', testResult.data[0]);
    }

  } catch (err) {
    console.log('❌ Исключение:', err.message);
  }
}

checkUsers().catch(console.error);
