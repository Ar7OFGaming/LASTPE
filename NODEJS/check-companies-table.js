// Проверяем структуру таблицы companies
const { query } = require('./config/postgres');

async function checkCompaniesTable() {
  console.log('🔍 Проверяем структуру таблицы companies...\n');

  try {
    // Получаем структуру таблицы
    const result = await query(`
      SELECT column_name, data_type, is_nullable 
      FROM information_schema.columns 
      WHERE table_name = 'companies' 
      ORDER BY ordinal_position
    `);

    if (result.error) {
      console.log('❌ Ошибка получения структуры:', result.error.message);
      return;
    }

    console.log('📊 Структура таблицы companies:');
    result.data.forEach(col => {
      console.log(`   ${col.column_name}: ${col.data_type} (${col.is_nullable === 'YES' ? 'nullable' : 'not null'})`);
    });

    // Проверяем, есть ли данные
    const countResult = await query('SELECT COUNT(*) as count FROM companies');
    console.log(`\n📊 Количество записей: ${countResult.data[0].count}`);

    if (countResult.data[0].count > 0) {
      const sampleResult = await query('SELECT * FROM companies LIMIT 1');
      console.log('\n📋 Пример записи:');
      console.log(JSON.stringify(sampleResult.data[0], null, 2));
    }

  } catch (err) {
    console.log('❌ Исключение:', err.message);
  }
}

checkCompaniesTable().catch(console.error);
