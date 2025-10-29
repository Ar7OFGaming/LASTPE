const userRepository = require('../repositories/UserRepository');
const profileRepository = require('../repositories/ProfileRepository');
const jobRoleRepository = require('../repositories/JobRoleRepository');
const Profile = require('../models/Profile');
const User = require('../models/User');

class ProfileService {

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

      const user = await userRepository.findById(profile.userId);
      const selectedRole = profile.role ? await jobRoleRepository.findById(profile.role) : null;

      return {
        userId: profile.userId,
        id_key: profile.id_key, // Pass id_key to client
        employeeEmail: user ? user.email : profile.gmail,
        employeeName: user ? user.fullName : profile.gmail.split('@')[0],
        profileData: profile.profileData || {},
        status: profile.status,
        isVerified: true,
        companyId: profile.companyId,
        selectedRole: selectedRole ? selectedRole.toDto() : null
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
    // This function should be used carefully to avoid creating duplicates
    const { employeeEmail, employeeName } = request;
    if (!employeeEmail) throw new Error('Employee email is required');

    let profile = await profileRepository.findByGmail(employeeEmail);
    if (profile) {
      // Profile already exists, maybe update it? For now, just return it.
      return { message: 'Profile already exists', userId: profile.userId };
    }

    let user = await userRepository.findByEmail(employeeEmail);
    if (!user) {
      user = new User({ email: employeeEmail, fullName: employeeName || employeeEmail.split('@')[0] });
      user = await userRepository.save(user);
    }

    profile = new Profile({ userId: user.id, gmail: employeeEmail });
    const savedProfile = await profileRepository.save(profile);

    return {
      message: 'Profile created successfully',
      userId: savedProfile.userId,
    };
  }
}

module.exports = new ProfileService();