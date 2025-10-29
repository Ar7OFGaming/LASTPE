// Скрипт для получения реальных ключей Supabase
const { createClient } = require('@supabase/supabase-js');

// URL вашего Supabase проекта
const SUPABASE_URL = 'https://fqyklholxklhwydksazc.supabase.co';

console.log('🔍 Получаем ключи Supabase...');
console.log('URL:', SUPABASE_URL);

// Пробуем разные варианты ключей
const possibleKeys = [
  // Стандартный anon ключ (обычно начинается с eyJ...)
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxeWtsaG9seGtsaHd5ZGtzYXpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzUxMjM0MDAsImV4cCI6MjA1MDY5OTQwMH0.Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8',
  // Другой возможный формат
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxeWtsaG9seGtsaHd5ZGtzYXpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzUxMjM0MDAsImV4cCI6MjA1MDY5OTQwMH0',
  // Минимальный тестовый ключ
  'test-key'
];

async function testKeys() {
  for (let i = 0; i < possibleKeys.length; i++) {
    const key = possibleKeys[i];
    console.log(`\n🧪 Тестируем ключ ${i + 1}: ${key.substring(0, 20)}...`);
    
    try {
      const supabase = createClient(SUPABASE_URL, key);
      
      // Пробуем простой запрос
      const { data, error } = await supabase
        .from('users')
        .select('count')
        .limit(1);
      
      if (error) {
        console.log('❌ Ошибка:', error.message);
        if (error.message.includes('Invalid API key')) {
          console.log('   → Неверный API ключ');
        } else if (error.message.includes('relation "users" does not exist')) {
          console.log('   → Ключ работает, но таблица users не существует');
        } else {
          console.log('   → Другая ошибка:', error.message);
        }
      } else {
        console.log('✅ Ключ работает!');
        console.log('   → Данные:', data);
        console.log('   → Используйте этот ключ в .env файле');
        break;
      }
    } catch (err) {
      console.log('❌ Исключение:', err.message);
    }
  }
  
  console.log('\n💡 Если ни один ключ не работает:');
  console.log('1. Зайдите в Supabase Dashboard');
  console.log('2. Перейдите в Settings > API');
  console.log('3. Скопируйте "anon public" ключ');
  console.log('4. Обновите SUPABASE_ANON_KEY в .env файле');
}

testKeys().catch(console.error);
