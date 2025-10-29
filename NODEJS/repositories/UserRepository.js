const { query } = require('../config/postgres');
const User = require('../models/User');

class UserRepository {
  async findByEmail(email) {
    try {
      const result = await query('SELECT * FROM users WHERE email = $1', [email]);
      if (result.error) throw result.error;
      if (result.data.length === 0) return null;
      return User.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error finding user by email:', error);
      throw error;
    }
  }

  async findById(id) {
    try {
      const result = await query('SELECT * FROM users WHERE id = $1', [id]);
      if (result.error) throw result.error;
      if (result.data.length === 0) return null;
      return User.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error finding user by ID:', error);
      throw error;
    }
  }

  async save(user) {
    try {
      // This simple logic avoids the crash but has the "creates new user" bug
      const existing = await this.findById(user.id);
      if (existing) {
        return await this.update(user);
      } else {
        return await this.insert(user);
      }
    } catch (error) {
      console.error('Error saving user:', error);
      throw error;
    }
  }

  async insert(user) {
    try {
      const supabaseData = user.toSupabase();
      const result = await query(
        `INSERT INTO users (id, email, full_name, activation_code, status) 
         VALUES ($1, $2, $3, $4, $5) 
         RETURNING *`,
        [user.id, supabaseData.email, supabaseData.full_name, supabaseData.activation_code, supabaseData.status]
      );
      if (result.error) throw result.error;
      return User.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error inserting user:', error);
      throw error;
    }
  }

  async update(user) {
    try {
      const supabaseData = user.toSupabase();
      const result = await query(
        `UPDATE users 
         SET email = $1, full_name = $2, status = $3, "Role" = $4, last_updated = NOW()
         WHERE id = $5 
         RETURNING *`,
        [
          supabaseData.email,
          supabaseData.full_name,
          supabaseData.status,
          supabaseData.Role,
          user.id
        ]
      );
      if (result.error) throw result.error;
      return User.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  }
}

module.exports = new UserRepository();
