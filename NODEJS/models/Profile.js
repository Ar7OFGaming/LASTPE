const { v4: uuidv4 } = require('uuid');

class Profile {
  constructor(data = {}) {
    this.userId = data.user_id || data.userId || null;
    this.idKey = data.id_key || data.idKey || null;
    this.profileData = data.profile_data || data.profileData || {};
    this.companyId = data.company_id || data.companyId || null;
    this.role = data.role || null;
    this.gmail = data.gmail || null;
    this.lastUpdated = data.last_updated || data.lastUpdated || new Date().toISOString();
  }

  // Convert to Supabase format
  toSupabase() {
    return {
      user_id: this.userId,
      id_key: this.idKey,
      profile_data: this.profileData,
      company_id: this.companyId,
      role: this.role,
      gmail: this.gmail,
      last_updated: this.lastUpdated
    };
  }

  // Create from Supabase data
  static fromSupabase(data) {
    const profile = new Profile();
    profile.userId = data.user_id;
    profile.idKey = data.id_key;
    profile.profileData = data.profile_data;
    profile.companyId = data.company_id;
    profile.role = data.role;
    profile.gmail = data.gmail;
    profile.lastUpdated = data.last_updated;
    return profile;
  }

  // Update profile data
  updateProfileData(newData) {
    this.profileData = { ...this.profileData, ...newData };
    this.lastUpdated = new Date().toISOString();
  }

  // Set status
  setStatus(status) {
    this.status = status;
    this.lastUpdated = new Date().toISOString();
  }

  // Check if profile is completed
  isCompleted() {
    return this.status === 'COMPLETED';
  }

  // Check if profile is pending
  isPending() {
    return this.status === 'PENDING';
  }

  // Get current position from profile data
  getCurrentPosition() {
    return this.profileData?.currentPosition || '';
  }

  // Get assigned role ID
  getAssignedRoleId() {
    return this.profileData?.assignedRoleId || null;
  }

  // Set job role data
  setJobRoleData(jobRole) {
    this.role = jobRole.id; // Обновляем поле role в профиле
    this.updateProfileData({
      currentPosition: jobRole.title,
      jobRoleData: jobRole.requirements || {},
      assignedRoleId: jobRole.id,
      description: jobRole.description || ''
    });
    this.setStatus('COMPLETED');
  }

  // Convert to DTO
  toDto() {
    return {
      userId: this.userId,
      idKey: this.idKey,
      profileData: this.profileData,
      companyId: this.companyId,
      role: this.role,
      gmail: this.gmail,
      lastUpdated: this.lastUpdated,
      isVerified: this.isCompleted(),
      aiProfileGenerated: false // For now, always false
    };
  }
}

module.exports = Profile;
