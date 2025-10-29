// Тестирование подключения к Supabase
const { supabase } = require('./config/supabase');

async function testConnection() {
  console.log('🧪 Тестируем подключение к Supabase...\n');

  try {
    // Тест 1: Простой запрос к таблице users
    console.log('1️⃣ Тестируем запрос к таблице users...');
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('id, email, full_name, activation_code, status')
      .limit(5);

    if (usersError) {
      console.log('❌ Ошибка запроса users:', usersError.message);
      if (usersError.message.includes('Invalid API key')) {
        console.log('   → Проблема с API ключом');
      } else if (usersError.message.includes('relation "users" does not exist')) {
        console.log('   → Таблица users не существует');
      }
    } else {
      console.log('✅ Запрос users успешен');
      console.log('   → Найдено пользователей:', users.length);
      console.log('   → Данные:', users);
    }

    // Тест 2: Вставка тестового пользователя
    console.log('\n2️⃣ Тестируем вставку тестового пользователя...');
    const testUser = {
      email: 'test-connection@example.com',
      full_name: 'Test Connection User',
      activation_code: 'TEST-CONNECTION-' + Date.now(),
      status: 'invited'
    };

    const { data: insertedUser, error: insertError } = await supabase
      .from('users')
      .insert([testUser])
      .select()
      .single();

    if (insertError) {
      console.log('❌ Ошибка вставки:', insertError.message);
    } else {
      console.log('✅ Вставка успешна');
      console.log('   → Создан пользователь:', insertedUser);
      
      // Удаляем тестового пользователя
      await supabase
        .from('users')
        .delete()
        .eq('id', insertedUser.id);
      console.log('   → Тестовый пользователь удален');
    }

  } catch (error) {
    console.log('❌ Общая ошибка:', error.message);
  }

  console.log('\n🎯 Тестирование завершено!');
}

testConnection().catch(console.error);
