// Тестируем авторизацию
const { findUserByActivationCode, updateUserStatus } = require('./config/postgres');
const { generateToken, verifyToken } = require('./config/jwt');

async function testAuth() {
  console.log('🧪 Тестируем авторизацию...\n');

  // Тестируем с реальным кодом из базы
  const testCodes = ['TEST123', 'cc3cde1c-ebe6-4a2a-ba37-5360a35e8662'];

  for (const activationCode of testCodes) {
    console.log(`🔍 Тестируем код: ${activationCode}`);
    
    try {
      // Ищем пользователя
      const { user, error } = await findUserByActivationCode(activationCode);
      
      if (error) {
        console.log('❌ Ошибка поиска:', error.message);
        continue;
      }
      
      if (!user) {
        console.log('❌ Пользователь не найден');
        continue;
      }
      
      console.log('✅ Пользователь найден:');
      console.log(`   📧 Email: ${user.email}`);
      console.log(`   👤 Имя: ${user.full_name}`);
      console.log(`   📊 Статус: ${user.status}`);
      
      // Генерируем токен
      const token = generateToken({
        userId: user.id,
        email: user.email,
        role: user.Role || 'EMPLOYEE'
      });
      
      console.log(`   🔑 Токен: ${token.substring(0, 50)}...`);
      
      // Проверяем токен
      try {
        const decoded = verifyToken(token);
        console.log('✅ Токен валиден:');
        console.log(`   📧 Email: ${decoded.sub}`);
        console.log(`   🆔 User ID: ${decoded.userId}`);
        console.log(`   📊 Роль: ${decoded.role}`);
      } catch (tokenError) {
        console.log('❌ Ошибка проверки токена:', tokenError.message);
      }
      
    } catch (err) {
      console.log('❌ Исключение:', err.message);
    }
    
    console.log('');
  }
}

testAuth().catch(console.error);