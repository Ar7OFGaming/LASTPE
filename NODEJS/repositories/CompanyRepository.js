const { query } = require('../config/postgres');
const Company = require('../models/Company');

class CompanyRepository {
  // Find company by ID
  async findById(id) {
    try {
      const result = await query(
        'SELECT * FROM companies WHERE id = $1',
        [id]
      );

      if (result.error) {
        throw result.error;
      }

      if (result.data.length === 0) {
        return null;
      }

      return Company.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error finding company by ID:', error);
      throw error;
    }
  }

  // Find company by name
  async findByName(name) {
    try {
      const result = await query(
        'SELECT * FROM companies WHERE name = $1',
        [name]
      );

      if (result.error) {
        throw result.error;
      }

      if (result.data.length === 0) {
        return null;
      }

      return Company.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error finding company by name:', error);
      throw error;
    }
  }

  // Get all companies
  async findAll() {
    try {
      const result = await query(
        'SELECT * FROM companies ORDER BY created_at DESC'
      );

      if (result.error) {
        throw result.error;
      }

      return result.data.map(company => Company.fromSupabase(company));
    } catch (error) {
      console.error('Error finding all companies:', error);
      throw error;
    }
  }

  // Save company (insert or update)
  async save(company) {
    try {
      if (company.id) {
        return await this.update(company);
      } else {
        return await this.insert(company);
      }
    } catch (error) {
      console.error('Error saving company:', error);
      throw error;
    }
  }

  // Insert new company
  async insert(company) {
    try {
      const supabaseData = company.toSupabase();
      const result = await query(
        `INSERT INTO companies (name, email) 
         VALUES ($1, $2) 
         RETURNING *`,
        [
          supabaseData.name,
          supabaseData.email || null
        ]
      );

      if (result.error) {
        throw result.error;
      }

      return Company.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error inserting company:', error);
      throw error;
    }
  }

  // Update existing company
  async update(company) {
    try {
      const supabaseData = company.toSupabase();
      const result = await query(
        `UPDATE companies 
         SET name = $1, email = $2
         WHERE id = $3 
         RETURNING *`,
        [
          supabaseData.name,
          supabaseData.email || null,
          company.id
        ]
      );

      if (result.error) {
        throw result.error;
      }

      if (result.data.length === 0) {
        throw new Error('Company not found');
      }

      return Company.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error updating company:', error);
      throw error;
    }
  }

  // Delete company by ID
  async deleteById(id) {
    try {
      const result = await query(
        'DELETE FROM companies WHERE id = $1',
        [id]
      );

      if (result.error) {
        throw result.error;
      }

      return true;
    } catch (error) {
      console.error('Error deleting company:', error);
      throw error;
    }
  }

  // Count companies
  async count() {
    try {
      const result = await query('SELECT COUNT(*) as count FROM companies');

      if (result.error) {
        throw result.error;
      }

      return parseInt(result.data[0].count) || 0;
    } catch (error) {
      console.error('Error counting companies:', error);
      throw error;
    }
  }
}

module.exports = new CompanyRepository();