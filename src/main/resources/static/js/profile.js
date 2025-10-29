// Profile Panel JavaScript

function getCurrentUserEmail() {
    try {
        const userString = localStorage.getItem('user');
        if (userString) {
            const userData = JSON.parse(userString);
            return userData.email || userData.username;
        }
    } catch (e) {
        console.error('Error getting user email', e);
    }
    return null;
}

class ProfilePanel {
    constructor() {
        this.currentProfile = null;
        this.init();
    }

    init() {
        this.loadCurrentUserProfile();
    }

    async loadCurrentUserProfile() {
        const email = getCurrentUserEmail();
        if (!email) {
            alert('Критическая ошибка: не удалось определить email пользователя. Пожалуйста, войдите в систему заново.');
            return;
        }

        try {
            const response = await fetch(`/api/profiles/search?email=${encodeURIComponent(email)}`);
            if (!response.ok) {
                 if (response.status === 404) {
                    console.log('Profile not found, attempting to create one.');
                    const userString = localStorage.getItem('user');
                    if (userString) {
                        await this.createNewProfile(JSON.parse(userString));
                    }
                    return;
                }
                throw new Error(`Ошибка сервера: ${response.status}`);
            }
            this.currentProfile = await response.json();
            this.displayProfile();
        } catch (error) {
            console.error('Error loading profile:', error);
            alert(`Не удалось загрузить профиль: ${error.message}`);
        }
    }

    async createNewProfile(userData) {
        try {
            const response = await fetch('/api/profiles/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + localStorage.getItem('token') },
                body: JSON.stringify({
                    employeeEmail: userData.email || userData.username,
                    employeeName: userData.fullName || 'Новый пользователь'
                })
            });
            if (response.ok) {
                await this.loadCurrentUserProfile();
            } else {
                alert('Не удалось создать профиль.');
            }
        } catch (error) {
            console.error('Error creating profile:', error);
        }
    }

    displayProfile() {
        if (!this.currentProfile) return;
        document.getElementById('profileName').textContent = this.currentProfile.employeeName || 'N/A';
        document.getElementById('profileEmail').textContent = this.currentProfile.employeeEmail || 'N/A';
        const verificationBadge = document.getElementById('verificationBadge');
        verificationBadge.className = 'badge bg-success';
        verificationBadge.textContent = 'Активен';
        this.displaySelectedRole();
    }

    displaySelectedRole() {
        const { selectedRole } = this.currentProfile;
        const selectedRoleCard = document.getElementById('selectedRoleCard');
        if (selectedRole) {
            selectedRoleCard.style.display = 'block';
            document.getElementById('selectedRoleTitle').textContent = selectedRole.title;
            document.getElementById('selectedRoleDescription').textContent = selectedRole.description || '';
            document.getElementById('desiredPosition').textContent = selectedRole.title;
        } else {
            selectedRoleCard.style.display = 'none';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.profilePanel = new ProfilePanel();
});

async function showJobRolesModal() {
    const modal = new bootstrap.Modal(document.getElementById('jobRolesModal'));
    const jobRolesList = document.getElementById('jobRolesList');
    jobRolesList.innerHTML = '<div class="text-center"><div class="spinner-border text-primary"></div></div>';
    modal.show();

    try {
        const response = await fetch('/api/job-roles', {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        if (!response.ok) throw new Error('Не удалось загрузить роли.');
        const result = await response.json();
        const roles = result.data || [];
        if (roles.length === 0) {
            jobRolesList.innerHTML = '<div class="alert alert-warning">Роли не найдены.</div>';
            return;
        }
        let html = '<div class="row g-3">';
        roles.forEach(role => {
            html += `
                <div class="col-md-6">
                    <div class="card h-100" style="background: rgba(255,255,255,0.05);">
                        <div class="card-body d-flex flex-column">
                            <h6 class="card-title">${role.title}</h6>
                            <p class="text-muted small flex-grow-1">${role.description || ''}</p>
                            <button class="btn btn-primary btn-sm w-100 mt-auto" onclick="selectJobRole('${role.id}', '${role.title.replace(/'/g, "\'")}')">Выбрать</button>
                        </div>
                    </div>
                </div>`;
        });
        html += '</div>';
        jobRolesList.innerHTML = html;
    } catch (error) {
        jobRolesList.innerHTML = `<div class="alert alert-danger">${error.message}</div>`;
    }
}

async function selectJobRole(roleId, roleTitle) {
    const email = getCurrentUserEmail();
    if (!email) {
        alert('Критическая ошибка: не удалось определить email.');
        return;
    }
    if (!confirm(`Вы уверены, что хотите выбрать роль "${roleTitle}"?`)) return;

    try {
        const response = await fetch(`/api/profiles/assign-job-role-flexible`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
            body: JSON.stringify({ jobRoleId: roleId, email: email })
        });
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Не удалось назначить роль');
        }
        alert(`Роль "${roleTitle}" успешно назначена!`);
        await window.profilePanel.loadCurrentUserProfile();
        const modal = bootstrap.Modal.getInstance(document.getElementById('jobRolesModal'));
        if (modal) modal.hide();
    } catch (error) {
        alert(`Ошибка назначения роли: ${error.message}`);
    }
}

async function buildAIProfile() {
    const email = getCurrentUserEmail();
    if (!email) {
        alert('Критическая ошибка: не удалось определить email. Пожалуйста, войдите снова.');
        return;
    }
    const buildBtn = document.getElementById('buildProfileBtn');
    const originalText = buildBtn.innerHTML;
    buildBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Загрузка...';
    buildBtn.disabled = true;

    try {
        const response = await fetch(`/api/profiles/search?email=${encodeURIComponent(email)}`, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        if (!response.ok) throw new Error('Не удалось получить данные профиля.');
        
        const profile = await response.json();
        
        const aiProfileTab = document.getElementById('ai-profile-tab');
        if (aiProfileTab) new bootstrap.Tab(aiProfileTab).show();

        if (profile && profile.profileData && (profile.profileData.hard_skills || profile.profileData.meta_skills)) {
            renderSkillsChart(profile.profileData);
        } else {
            const skillsChartCard = document.getElementById('skillsChartCard');
            skillsChartCard.style.display = 'block';
            const chartCanvas = document.getElementById('skillsChart');
            const chartContainer = chartCanvas.parentNode;
            chartContainer.innerHTML = '<div class="alert alert-warning">Данные о навыках (profile_data) для построения графика не найдены.</div>';
        }
    } catch (error) {
        alert(`Ошибка: ${error.message}`);
    } finally {
        buildBtn.innerHTML = originalText;
        buildBtn.disabled = false;
    }
}

let skillsChartInstance = null;

function renderSkillsChart(profileData) {
    const chartElement = document.getElementById('skillsChart');
    if (!chartElement) {
        console.error('Canvas element for chart not found!');
        return;
    }
    const ctx = chartElement.getContext('2d');
    if (!ctx) {
        console.error('Could not get 2D context from canvas!');
        return;
    }

    if (skillsChartInstance) {
        skillsChartInstance.destroy();
    }

    const allSkills = [...(profileData.hard_skills || []), ...(profileData.meta_skills || [])];
    
    if (allSkills.length === 0) {
        const skillsChartCard = document.getElementById('skillsChartCard');
        skillsChartCard.style.display = 'block';
        skillsChartCard.innerHTML = '<div class="card-body"><div class="alert alert-info">Данные о навыках не найдены.</div></div>';
        return;
    }

    allSkills.sort((a, b) => a.display_score - b.display_score);

    const labels = allSkills.map(skill => skill.skill_name);
    const data = allSkills.map(skill => skill.display_score);

    skillsChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Display Score',
                data: data,
                backgroundColor: 'rgba(118, 75, 162, 0.6)',
                borderColor: 'rgba(118, 75, 162, 1)',
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Оценка навыков (Display Score)',
                    font: { size: 18 }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
    
    document.getElementById('skillsChartCard').style.display = 'block';
}
