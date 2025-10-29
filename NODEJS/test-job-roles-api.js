// Тестируем API job-roles напрямую
const JobRoleController = require('./controllers/JobRoleController');

async function testJobRolesAPI() {
  console.log('🧪 Тестируем API job-roles напрямую...\n');

  // Создаем mock request и response
  const mockReq = {
    user: {
      userId: '8bfab07e-0076-4563-bcbf-5a40491db4e2' // ID тестового пользователя
    }
  };

  const mockRes = {
    json: (data) => {
      console.log('✅ Ответ API:', JSON.stringify(data, null, 2));
    },
    status: (code) => {
      console.log(`📊 Статус: ${code}`);
      return {
        json: (data) => {
          console.log('❌ Ошибка API:', JSON.stringify(data, null, 2));
        }
      };
    }
  };

  try {
    console.log('1️⃣ Тест: Получение ролей для пользователя');
    await JobRoleController.getJobRoles(mockReq, mockRes);

    console.log('\n2️⃣ Тест: Получение всех ролей');
    await JobRoleController.getAllJobRoles(mockReq, mockRes);

  } catch (error) {
    console.log('❌ Ошибка тестирования:', error.message);
    console.error(error);
  }
}

testJobRolesAPI().catch(console.error);
