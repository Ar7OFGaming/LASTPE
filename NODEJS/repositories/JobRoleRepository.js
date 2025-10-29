const { query } = require('../config/postgres');
const JobRole = require('../models/JobRole');

class JobRoleRepository {
  // Find job role by ID
  async findById(id) {
    try {
      const result = await query(
        'SELECT * FROM job_roles WHERE id = $1',
        [id]
      );

      if (result.error) {
        throw result.error;
      }

      if (result.data.length === 0) {
        return null;
      }

      return JobRole.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error finding job role by ID:', error);
      throw error;
    }
  }

  // Find job roles by company ID
  async findByCompanyId(companyId) {
    try {
      const result = await query(
        'SELECT * FROM job_roles WHERE company_id = $1 ORDER BY created_at DESC',
        [companyId]
      );

      if (result.error) {
        throw result.error;
      }

      return result.data.map(jobRole => JobRole.fromSupabase(jobRole));
    } catch (error) {
      console.error('Error finding job roles by company ID:', error);
      throw error;
    }
  }

  // Find roles for a specific company OR global roles
  async findForCompanyOrGlobal(companyId) {
    try {
      let sql, params;
      
      if (companyId) {
        // Roles for the specific company OR global roles (company_id is null)
        sql = 'SELECT * FROM job_roles WHERE company_id = $1 OR company_id IS NULL ORDER BY created_at DESC';
        params = [companyId];
      } else {
        // Only global roles if user has no company
        sql = 'SELECT * FROM job_roles WHERE company_id IS NULL ORDER BY created_at DESC';
        params = [];
      }

      const result = await query(sql, params);

      if (result.error) {
        throw result.error;
      }

      return result.data.map(jobRole => JobRole.fromSupabase(jobRole));
    } catch (error) {
      console.error('Error finding for company or global roles:', error);
      throw error;
    }
  }

  // Get all job roles
  async findAll() {
    try {
      const result = await query(
        'SELECT * FROM job_roles ORDER BY created_at DESC'
      );

      if (result.error) {
        throw result.error;
      }

      return result.data.map(jobRole => JobRole.fromSupabase(jobRole));
    } catch (error) {
      console.error('Error finding all job roles:', error);
      throw error;
    }
  }

  // Save job role (insert or update)
  async save(jobRole) {
    try {
      if (jobRole.id) {
        return await this.update(jobRole);
      } else {
        return await this.insert(jobRole);
      }
    } catch (error) {
      console.error('Error saving job role:', error);
      throw error;
    }
  }

  // Insert new job role
  async insert(jobRole) {
    try {
      const supabaseData = jobRole.toSupabase();
      const result = await query(
        `INSERT INTO job_roles (company_id, role_type, title, description, requirements) 
         VALUES ($1, $2, $3, $4, $5) 
         RETURNING *`,
        [
          supabaseData.company_id,
          supabaseData.role_type,
          supabaseData.title,
          supabaseData.description,
          JSON.stringify(supabaseData.requirements)
        ]
      );

      if (result.error) {
        throw result.error;
      }

      return JobRole.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error inserting job role:', error);
      throw error;
    }
  }

  // Update existing job role
  async update(jobRole) {
    try {
      const supabaseData = jobRole.toSupabase();
      const result = await query(
        `UPDATE job_roles 
         SET company_id = $1, role_type = $2, title = $3, description = $4, 
             requirements = $5, updated_at = NOW()
         WHERE id = $6 
         RETURNING *`,
        [
          supabaseData.company_id,
          supabaseData.role_type,
          supabaseData.title,
          supabaseData.description,
          JSON.stringify(supabaseData.requirements),
          jobRole.id
        ]
      );

      if (result.error) {
        throw result.error;
      }

      if (result.data.length === 0) {
        throw new Error('Job role not found');
      }

      return JobRole.fromSupabase(result.data[0]);
    } catch (error) {
      console.error('Error updating job role:', error);
      throw error;
    }
  }

  // Delete job role by ID
  async deleteById(id) {
    try {
      const result = await query(
        'DELETE FROM job_roles WHERE id = $1',
        [id]
      );

      if (result.error) {
        throw result.error;
      }

      return true;
    } catch (error) {
      console.error('Error deleting job role:', error);
      throw error;
    }
  }

  // Count job roles
  async count() {
    try {
      const result = await query('SELECT COUNT(*) as count FROM job_roles');

      if (result.error) {
        throw result.error;
      }

      return parseInt(result.data[0].count) || 0;
    } catch (error) {
      console.error('Error counting job roles:', error);
      throw error;
    }
  }

  // Count job roles by company
  async countByCompanyId(companyId) {
    try {
      const result = await query(
        'SELECT COUNT(*) as count FROM job_roles WHERE company_id = $1',
        [companyId]
      );

      if (result.error) {
        throw result.error;
      }

      return parseInt(result.data[0].count) || 0;
    } catch (error) {
      console.error('Error counting job roles by company:', error);
      throw error;
    }
  }
}

module.exports = new JobRoleRepository();