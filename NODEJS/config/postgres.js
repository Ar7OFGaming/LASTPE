require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// Функция для выполнения запросов
async function query(text, params) {
  const client = await pool.connect();
  try {
    const result = await client.query(text, params);
    return { data: result.rows, error: null };
  } catch (err) {
    return { data: null, error: err };
  } finally {
    client.release();
  }
}

// Функция для поиска пользователя по activation_code
async function findUserByActivationCode(activationCode) {
  const result = await query(
    'SELECT id, email, full_name, activation_code, status FROM users WHERE activation_code = $1',
    [activationCode]
  );
  
  if (result.error) {
    return { user: null, error: result.error };
  }
  
  if (result.data.length === 0) {
    return { user: null, error: { message: 'User not found' } };
  }
  
  return { user: result.data[0], error: null };
}

// Функция для обновления статуса пользователя
async function updateUserStatus(activationCode, status) {
  const result = await query(
    'UPDATE users SET status = $1 WHERE activation_code = $2 RETURNING *',
    [status, activationCode]
  );
  
  if (result.error) {
    return { error: result.error };
  }
  
  return { error: null };
}

// Функция для вставки пользователя
async function insertUser(userData) {
  const result = await query(
    'INSERT INTO users (email, full_name, activation_code, status) VALUES ($1, $2, $3, $4) RETURNING *',
    [userData.email, userData.full_name, userData.activation_code, userData.status]
  );
  
  if (result.error) {
    return { data: null, error: result.error };
  }
  
  return { data: result.data[0], error: null };
}

module.exports = {
  query,
  findUserByActivationCode,
  updateUserStatus,
  insertUser
};
