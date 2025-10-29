const jobRoleRepository = require('../repositories/JobRoleRepository');
const profileRepository = require('../repositories/ProfileRepository');

class JobRoleController {
  // Получить все роли для компании пользователя или глобальные роли
  async getJobRoles(req, res) {
    try {
      const userId = req.user.userId;

      // Найти профиль пользователя для определения компании
      const profile = await profileRepository.findByUserId(userId);
      const companyId = profile ? profile.companyId : null;

      // DEBUG: Log the company ID being used for the query
      console.log(`[JobRoleController] Fetching roles for userId: ${userId}, companyId: ${companyId}`);

      // Получить роли для компании или глобальные роли
      const jobRoles = await jobRoleRepository.findForCompanyOrGlobal(companyId);

      res.json({
        success: true,
        data: jobRoles.map(role => role.toDto()),
        count: jobRoles.length
      });
    } catch (error) {
      console.error('Ошибка при получении ролей:', error);
      res.status(500).json({
        success: false,
        error: 'Не удалось получить список ролей',
        message: error.message
      });
    }
  }

  // Получить все роли (для админов)
  async getAllJobRoles(req, res) {
    try {
      const jobRoles = await jobRoleRepository.findAll();

      res.json({
        success: true,
        data: jobRoles.map(role => role.toDto()),
        count: jobRoles.length
      });
    } catch (error) {
      console.error('Ошибка при получении всех ролей:', error);
      res.status(500).json({
        success: false,
        error: 'Не удалось получить список всех ролей',
        message: error.message
      });
    }
  }

  // Получить роль по ID
  async getJobRoleById(req, res) {
    try {
      const { id } = req.params;
      const jobRole = await jobRoleRepository.findById(id);

      if (!jobRole) {
        return res.status(404).json({
          success: false,
          error: 'Роль не найдена'
        });
      }

      res.json({
        success: true,
        data: jobRole.toDto()
      });
    } catch (error) {
      console.error('Ошибка при получении роли по ID:', error);
      res.status(500).json({
        success: false,
        error: 'Не удалось получить роль',
        message: error.message
      });
    }
  }

  // Создать новую роль
  async createJobRole(req, res) {
    try {
      const { title, description, requirements, companyId, roleType } = req.body;

      // Валидация обязательных полей
      if (!title || !roleType) {
        return res.status(400).json({
          success: false,
          error: 'Название и тип роли обязательны'
        });
      }

      // Проверка валидности типа роли
      const validRoleTypes = ['ROLE', 'VACANCY', 'TEMPLATE'];
      if (!validRoleTypes.includes(roleType)) {
        return res.status(400).json({
          success: false,
          error: 'Недопустимый тип роли. Допустимые типы: ROLE, VACANCY, TEMPLATE'
        });
      }

      const jobRoleData = {
        title,
        description: description || '',
        requirements: requirements || {},
        companyId: companyId || null,
        roleType
      };

      const jobRole = await jobRoleRepository.insert(jobRoleData);

      res.status(201).json({
        success: true,
        data: jobRole.toDto(),
        message: 'Роль успешно создана'
      });
    } catch (error) {
      console.error('Ошибка при создании роли:', error);
      res.status(500).json({
        success: false,
        error: 'Не удалось создать роль',
        message: error.message
      });
    }
  }

  // Обновить роль
  async updateJobRole(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const existingRole = await jobRoleRepository.findById(id);
      if (!existingRole) {
        return res.status(404).json({
          success: false,
          error: 'Роль не найдена'
        });
      }

      // Обновить данные роли
      existingRole.updateData(updateData);
      const updatedRole = await jobRoleRepository.update(existingRole);

      res.json({
        success: true,
        data: updatedRole.toDto(),
        message: 'Роль успешно обновлена'
      });
    } catch (error) {
      console.error('Ошибка при обновлении роли:', error);
      res.status(500).json({
        success: false,
        error: 'Не удалось обновить роль',
        message: error.message
      });
    }
  }

  // Удалить роль
  async deleteJobRole(req, res) {
    try {
      const { id } = req.params;

      const existingRole = await jobRoleRepository.findById(id);
      if (!existingRole) {
        return res.status(404).json({
          success: false,
          error: 'Роль не найдена'
        });
      }

      await jobRoleRepository.deleteById(id);

      res.json({
        success: true,
        message: 'Роль успешно удалена'
      });
    } catch (error) {
      console.error('Ошибка при удалении роли:', error);
      res.status(500).json({
        success: false,
        error: 'Не удалось удалить роль',
        message: error.message
      });
    }
  }
}

module.exports = new JobRoleController();
