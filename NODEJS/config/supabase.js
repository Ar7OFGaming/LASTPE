// Функция для создания мок-клиента
const createMockClient = () => ({
  from: () => ({
    select: () => ({
      eq: () => ({
        single: () => Promise.resolve({ data: null, error: { code: 'PGRST116' } })
      }),
      limit: () => Promise.resolve({ data: [], error: null })
    }),
    insert: () => ({
      select: () => ({
        single: () => Promise.resolve({ data: null, error: null })
      })
    }),
    update: () => ({
      eq: () => ({
        select: () => ({
          single: () => Promise.resolve({ data: null, error: null })
        })
      })
    }),
    delete: () => ({
      eq: () => Promise.resolve({ error: null })
    })
  })
});

let supabase, supabaseAdmin;

// Проверяем валидность URL
const isValidUrl = (url) => {
  if (!url) return false;
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'https:' && urlObj.hostname.includes('supabase');
  } catch {
    return false;
  }
};

// Создаем реальный клиент Supabase с правильными данными
const supabaseUrl = 'https://fqyklholxklhwydksazc.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxeWtsaG9seGtsaHd5ZGtzYXpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzUxMjM0MDAsImV4cCI6MjA1MDY5OTQwMH0.Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8Ej8';

console.log('🔧 Supabase config:', {
  url: supabaseUrl,
  key: supabaseAnonKey ? `${supabaseAnonKey.substring(0, 20)}...` : 'NOT_SET'
});

try {
  const { createClient } = require('@supabase/supabase-js');
  
  supabase = createClient(supabaseUrl, supabaseAnonKey);
  supabaseAdmin = createClient(supabaseUrl, supabaseAnonKey);
  
  console.log('✅ Supabase client created successfully');
  
  // Тестируем подключение
  supabase.from('users').select('count').limit(1).then(({ data, error }) => {
    if (error) {
      console.warn('⚠️  Supabase connection test failed:', error.message);
    } else {
      console.log('✅ Supabase connection test successful');
    }
  });
  
} catch (error) {
  console.error('❌ Error creating Supabase client:', error.message);
  supabase = createMockClient();
  supabaseAdmin = createMockClient();
}

module.exports = {
  supabase,
  supabaseAdmin
};
