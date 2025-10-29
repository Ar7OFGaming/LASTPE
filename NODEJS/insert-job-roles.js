// Вставляем тестовые роли в job_roles
const { query } = require('./config/postgres');

async function insertJobRoles() {
  console.log('📊 Вставляем тестовые роли в job_roles...\n');

  const jobRoles = [
    {
      title: 'Frontend Developer',
      description: 'Разработка пользовательского интерфейса',
      role_type: 'ROLE',
      requirements: {
        skills: ['JavaScript', 'React', 'HTML', 'CSS'],
        experience: '2+ years',
        education: 'Computer Science or related'
      }
    },
    {
      title: 'Backend Developer',
      description: 'Разработка серверной части приложения',
      role_type: 'ROLE',
      requirements: {
        skills: ['Node.js', 'PostgreSQL', 'REST API', 'Docker'],
        experience: '3+ years',
        education: 'Computer Science or related'
      }
    },
    {
      title: 'Full Stack Developer',
      description: 'Полноценная разработка приложения',
      role_type: 'ROLE',
      requirements: {
        skills: ['JavaScript', 'Node.js', 'React', 'PostgreSQL'],
        experience: '4+ years',
        education: 'Computer Science or related'
      }
    },
    {
      title: 'DevOps Engineer',
      description: 'Настройка инфраструктуры и деплой',
      role_type: 'ROLE',
      requirements: {
        skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
        experience: '3+ years',
        education: 'Computer Science or related'
      }
    },
    {
      title: 'UI/UX Designer',
      description: 'Дизайн пользовательского интерфейса',
      role_type: 'ROLE',
      requirements: {
        skills: ['Figma', 'Adobe Creative Suite', 'User Research', 'Prototyping'],
        experience: '2+ years',
        education: 'Design or related'
      }
    },
    {
      title: 'Project Manager',
      description: 'Управление проектами и командами',
      role_type: 'ROLE',
      requirements: {
        skills: ['Agile', 'Scrum', 'Team Management', 'Communication'],
        experience: '5+ years',
        education: 'Business or related'
      }
    }
  ];

  try {
    // Очищаем существующие роли
    await query('DELETE FROM job_roles WHERE company_id IS NULL');
    console.log('🧹 Очистили существующие глобальные роли');

    // Вставляем новые роли
    for (const role of jobRoles) {
      const result = await query(
        `INSERT INTO job_roles (title, description, role_type, requirements, company_id) 
         VALUES ($1, $2, $3, $4, $5) 
         RETURNING id, title`,
        [
          role.title,
          role.description,
          role.role_type,
          JSON.stringify(role.requirements),
          null // Глобальные роли
        ]
      );

      if (result.error) {
        console.log(`❌ Ошибка вставки роли ${role.title}:`, result.error.message);
      } else {
        console.log(`✅ Роль добавлена: ${result.data[0].title} (ID: ${result.data[0].id})`);
      }
    }

    // Проверяем результат
    const checkResult = await query('SELECT COUNT(*) as count FROM job_roles WHERE company_id IS NULL');
    console.log(`\n📊 Всего глобальных ролей: ${checkResult.data[0].count}`);

  } catch (err) {
    console.log('❌ Исключение:', err.message);
  }
}

insertJobRoles().catch(console.error);
