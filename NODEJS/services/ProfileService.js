const userRepository = require('../repositories/UserRepository');
const profileRepository = require('../repositories/ProfileRepository');
const jobRoleRepository = require('../repositories/JobRoleRepository');
const Profile = require('../models/Profile');
const User = require('../models/User');

class ProfileService {

  async getSnapshotsByUserId(userId) {
    try {
      return await profileRepository.getSnapshotsByUserId(userId);
    } catch (error) {
      console.error('Error getting snapshots in service:', error);
      throw error;
    }
  }

  async findProfileByEmail(email) {
    try {
      let profile = await profileRepository.findByGmail(email);
      if (!profile) {
        const user = await userRepository.findByEmail(email);
        if (user) {
          profile = await profileRepository.findByUserId(user.id);
        }
      }

      if (!profile) return null;

      let user = null;
      if (profile.userId) {
        user = await userRepository.findById(profile.userId);
      }
      
      const selectedRole = profile.role ? await jobRoleRepository.findById(profile.role) : null;

      return {
        userId: profile.userId,
        id_key: profile.id_key, // Pass id_key to client
        employeeEmail: user ? user.email : profile.gmail,
        employeeName: user ? user.fullName : (profile.gmail ? profile.gmail.split('@')[0] : 'Unknown User'),
        profileData: profile.profileData || {},
        status: profile.status,
        isVerified: true,
        selectedRole: selectedRole ? selectedRole.toDto() : null,
        courses: profile.courses // <<< THIS IS THE FIX
      };
    } catch (error) {
      console.error('Error in findProfileByEmail:', error);
      throw error;
    }
  }

  async assignJobRoleFlexible(jobRoleId, activationCode, email) {
    try {
      let profile = await profileRepository.findByGmail(email);

      if (!profile) {
        // This fallback should ideally not be hit if profile exists
        let user = await userRepository.findByEmail(email);
        if (!user) {
          user = new User({ email, fullName: email.split('@')[0] });
          user = await userRepository.save(user);
        }
        profile = new Profile({ userId: user.id, gmail: email });
      }

      const jobRole = await jobRoleRepository.findById(jobRoleId);
      if (!jobRole) throw new Error('Job role not found');

      profile.setJobRoleData(jobRole);
      await profileRepository.save(profile);

      return { message: 'Job role assigned successfully' };
    } catch (error) {
      console.error('Error in assignJobRoleFlexible:', error);
      throw error;
    }
  }
  
  async createEmployeeProfile(request) {
    const { employeeEmail, employeeName } = request;
    if (!employeeEmail) throw new Error('Employee email is required');

    // 1. Найти пользователя. Если его нет - это ошибка.
    const user = await userRepository.findByEmail(employeeEmail);
    if (!user) {
      // НЕ СОЗДАЕМ НОВОГО ПОЛЬЗОВАТЕЛЯ. Профиль можно создать только для существующего.
      throw new Error('User with this email does not exist. Cannot create a profile.');
    }

    // 2. Проверить, есть ли у пользователя уже профиль.
    let profile = await profileRepository.findByUserId(user.id);
    if (profile) {
      return { message: 'Profile already exists for this user', userId: profile.userId };
    }
    
    // 3. Если профиля нет - создать его.
    profile = new Profile({ userId: user.id, idKey: user.id, gmail: user.email });
    const savedProfile = await profileRepository.save(profile);

    return {
      message: 'Profile created successfully',
      userId: savedProfile.userId,
    };
  }
}

module.exports = new ProfileService();