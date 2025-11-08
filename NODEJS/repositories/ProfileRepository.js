const { query } = require('../config/postgres');
const Profile = require('../models/Profile');

class ProfileRepository {

  async getSnapshotsByUserId(userId) {
    try {
      // userId здесь - это users.id из токена.
      // 1. Находим email пользователя по users.id.
      // 2. Находим profiles.user_id по email.
      // 3. Находим снимки по profiles.user_id.
      const result = await query(
        `SELECT ps.profile_data, ps.timestamp 
         FROM profile_snapshots ps 
         WHERE ps.user_id = (
           SELECT p.user_id 
           FROM profiles p 
           JOIN users u ON p.gmail = u.email 
           WHERE u.id = $1
         )
         ORDER BY ps.timestamp ASC`,
        [userId]
      );
      if (result.error) throw result.error;
      return result.data;
    } catch (error) {
      console.error('Error fetching snapshots by user ID:', error);
      throw error;
    }
  }

  async findByUserId(userId) {
    try {
      const result = await query('SELECT * FROM profiles WHERE user_id = $1', [userId]);
      if (result.error) throw result.error;
      if (result.data.length === 0) return null;
      return Profile.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error finding profile by user ID:', error);
      throw error;
    }
  }

  async findByGmail(gmail) {
    try {
      if (!gmail) return null;
      const result = await query('SELECT user_id, profile_data, gmail, role, id_key, last_updated, courses FROM profiles WHERE gmail = $1', [gmail]);
      if (result.error) throw result.error;
      if (result.data.length === 0) return null;
      return Profile.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error finding profile by gmail:', error);
      throw error;
    }
  }
  
  async findByIdKey(idKey) {
    try {
      if (!idKey) return null;
      const result = await query('SELECT * FROM profiles WHERE id_key = $1', [idKey]);
      if (result.error) throw result.error;
      if (result.data.length === 0) return null;
      return Profile.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error finding profile by id_key:', error);
      throw error;
    }
  }

  // Corrected save logic
  async save(profile) {
    try {
      // Prioritize id_key for finding existing profiles
      const existing = await this.findByIdKey(profile.id_key) || await this.findByUserId(profile.userId);
      if (existing) {
        // Ensure the profile object has the correct id_key for update
        profile.id_key = existing.id_key;
        return await this.update(profile);
      } else {
        return await this.insert(profile);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      throw error;
    }
  }

  async insert(profile) {
    try {
      const supabaseData = profile.toSupabase();
      const result = await query(
        `INSERT INTO profiles (user_id, profile_data, gmail, role, id_key, last_updated) 
         VALUES ($1, $2, $3, $4, $5, NOW()) 
         RETURNING *`,
        [
          supabaseData.user_id,
          JSON.stringify(supabaseData.profile_data || {}),
          supabaseData.gmail,
          supabaseData.role,
          supabaseData.id_key || require('crypto').randomUUID() // Ensure id_key is present
        ]
      );
      if (result.error) throw result.error;
      return Profile.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error inserting profile:', error);
      throw error;
    }
  }

  // Corrected UPDATE to use id_key
  async update(profile) {
    try {
      const supabaseData = profile.toSupabase();
      if (!supabaseData.id_key) {
        throw new Error('Cannot update profile without id_key');
      }
      const result = await query(
        `UPDATE profiles 
         SET profile_data = $1, gmail = $2, role = $3, last_updated = NOW(), user_id = $4
         WHERE id_key = $5 
         RETURNING *`,
        [
          JSON.stringify(supabaseData.profile_data || {}),
          supabaseData.gmail,
          supabaseData.role,
          supabaseData.user_id,
          supabaseData.id_key
        ]
      );
      if (result.error) throw result.error;
      if (result.data.length === 0) throw new Error('Profile not found for update');
      return Profile.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  }
}

module.exports = new ProfileRepository();