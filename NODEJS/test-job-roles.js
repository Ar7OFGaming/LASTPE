// Тестируем API job-roles
const { query } = require('./config/postgres');
const JobRoleRepository = require('./repositories/JobRoleRepository');

async function testJobRoles() {
  console.log('🧪 Тестируем job-roles API...\n');

  try {
    // Тест 1: Получаем все роли
    console.log('1️⃣ Тест: Получение всех ролей');
    const allRoles = await JobRoleRepository.findAll();
    console.log(`✅ Найдено ролей: ${allRoles.length}`);
    
    allRoles.forEach((role, index) => {
      console.log(`   ${index + 1}. ${role.title} (${role.roleType})`);
    });

    // Тест 2: Получаем глобальные роли
    console.log('\n2️⃣ Тест: Получение глобальных ролей');
    const globalRoles = await JobRoleRepository.findForCompanyOrGlobal(null);
    console.log(`✅ Найдено глобальных ролей: ${globalRoles.length}`);

    // Тест 3: Получаем роль по ID
    if (allRoles.length > 0) {
      console.log('\n3️⃣ Тест: Получение роли по ID');
      const firstRole = allRoles[0];
      const roleById = await JobRoleRepository.findById(firstRole.id);
      
      if (roleById) {
        console.log(`✅ Роль найдена: ${roleById.title}`);
      } else {
        console.log('❌ Роль не найдена');
      }
    }

    // Тест 4: Проверяем структуру данных
    console.log('\n4️⃣ Тест: Структура данных');
    if (allRoles.length > 0) {
      const role = allRoles[0];
      console.log('✅ Структура роли:');
      console.log(`   ID: ${role.id}`);
      console.log(`   Название: ${role.title}`);
      console.log(`   Описание: ${role.description}`);
      console.log(`   Тип: ${role.roleType}`);
      console.log(`   Требования: ${JSON.stringify(role.requirements, null, 2)}`);
    }

  } catch (error) {
    console.log('❌ Ошибка тестирования:', error.message);
  }
}

testJobRoles().catch(console.error);
