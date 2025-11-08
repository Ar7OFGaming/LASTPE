// development.js

document.addEventListener('DOMContentLoaded', () => {
    const devPanel = new DevelopmentPanel();
    devPanel.loadData();
});

class DevelopmentPanel {
    constructor() {
        this.token = localStorage.getItem('token');
        this.user = JSON.parse(localStorage.getItem('user'));
        this.competenciesContainer = document.getElementById('competenciesContent');
        this.coursesContainer = document.querySelector('.section:not(.section-left) .section-content');
    }

    async loadData() {
        if (!this.token || !this.user) {
            this.displayError('Необходима авторизация для просмотра этой страницы.');
            this.displayCoursesError('Необходима авторизация для просмотра этой страницы.');
            return;
        }

        try {
            const profile = await this.fetchUserProfile();
            
            // Render Competencies
            if (!profile || !profile.selectedRole || !profile.selectedRole.id) {
                this.displayError('Вам не назначена роль. План развития не может быть построен.');
            } else {
                const roleId = profile.selectedRole.id;
                const jobRole = await this.fetchJobRole(roleId);
                if (!jobRole || !jobRole.requirements) {
                    this.displayError('Не удалось загрузить требования для вашей роли.');
                } else {
                    this.renderCompetencies(jobRole.requirements);
                }
            }

            // Render Courses
            if (profile && profile.courses) {
                let coursesData = profile.courses;
                if (typeof coursesData === 'string') {
                    try {
                        coursesData = JSON.parse(coursesData);
                    } catch (parseError) {
                        console.error('Error parsing profile.courses:', parseError);
                        this.displayCoursesError("Ошибка при обработке данных курсов.");
                        return;
                    }
                }
                this.renderCourses(coursesData);
            } else {
                this.displayCoursesError("План развития и курсы еще не сгенерированы.");
            }

        } catch (error) {
            console.error('Ошибка при загрузке данных для страницы развития:', error);
            this.displayError(`Произошла ошибка: ${error.message}`);
            this.displayCoursesError(`Произошла ошибка: ${error.message}`);
        }
    }

    async fetchUserProfile() {
        const email = this.user.email || this.user.user?.email;
        if (!email) throw new Error('Email пользователя не найден.');
        const response = await fetch(`/api/profiles/search?email=${encodeURIComponent(email)}`, {
            headers: { 'Authorization': `Bearer ${this.token}` }
        });
        if (!response.ok) throw new Error(`Не удалось загрузить профиль пользователя (статус: ${response.status})`);
        return await response.json();
    }

    async fetchJobRole(roleId) {
        const response = await fetch(`/api/job-roles/${roleId}`, {
            headers: { 'Authorization': `Bearer ${this.token}` }
        });
        if (!response.ok) throw new Error(`Не удалось загрузить детали роли (статус: ${response.status})`);
        const roleData = await response.json();
        return roleData.data;
    }

    renderCompetencies(requirements) {
        const reqs = typeof requirements === 'string' ? JSON.parse(requirements) : requirements;
        const { hard_skills = [], meta_skills = [] } = reqs;
        if (hard_skills.length === 0 && meta_skills.length === 0) {
            this.displayError('Требования для данной роли не определены.');
            return;
        }
        let html = '<div style="width: 100%; max-width: 600px;">';
        if (hard_skills.length > 0) {
            html += '<h4 style="margin-bottom: 1.5rem; text-align: center; color: #ffdd2d;">Hard Skills</h4>';
            html += hard_skills.map(skill => this.createSkillProgressBar(skill)).join('');
        }
        if (meta_skills.length > 0) {
            html += '<h4 style="margin-top: 2.5rem; margin-bottom: 1.5rem; text-align: center; color: #ffdd2d;">Meta Skills</h4>';
            html += meta_skills.map(skill => this.createSkillProgressBar(skill)).join('');
        }
        html += '</div>';
        this.competenciesContainer.innerHTML = html;
    }

    renderCourses(courses) {
        const plan = typeof courses === 'string' ? JSON.parse(courses) : courses;

        if (!plan || !plan.development_plan || plan.development_plan.length === 0) {
            this.displayCoursesError("Рекомендованные курсы отсутствуют в вашем плане развития.");
            return;
        }

        let html = `<div style="width: 100%; max-width: 600px;">`;

        plan.development_plan.forEach(item => {
            html += `
                <div class="skill-development-block" style="margin-bottom: 2rem; padding: 1.5rem; background: rgba(255,255,255,0.05); border-radius: 12px;">
                    <h5 style="color: #ffdd2d; margin-bottom: 0.5rem;">${item.skill_to_develop}</h5>
                    <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem; margin-bottom: 1.5rem;">${item.message}</p>
                    <div class="courses-list">
            `;

            if (item.recommended_path && item.recommended_path.length > 0) {
                item.recommended_path.forEach(course => {
                    html += `
                        <a href="${course.link}" target="_blank" class="course-link">
                            <div class="course-title">${course.title}</div>
                            <div class="course-details">
                                <span class="course-badge">${course.type}</span>
                                <span class="course-complexity">Сложность: ${course.complexity}</span>
                            </div>
                        </a>
                    `;
                });
            }

            html += `</div></div>`;
        });

        html += '</div>';
        this.coursesContainer.innerHTML = html;
        this.addCourseStyles();
    }
    
    addCourseStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .course-link {
                display: block;
                text-decoration: none;
                color: white;
                background: rgba(0,0,0,0.2);
                padding: 1rem;
                border-radius: 8px;
                margin-bottom: 1rem;
                transition: all 0.3s ease;
                border-left: 3px solid transparent;
            }
            .course-link:hover {
                background: rgba(0,0,0,0.4);
                transform: translateX(5px);
                border-left-color: #ffdd2d;
            }
            .course-title {
                font-weight: 600;
            }
            .course-details {
                font-size: 0.85rem;
                color: rgba(255,255,255,0.6);
                margin-top: 0.5rem;
            }
            .course-badge {
                background: #ffdd2d;
                color: black;
                padding: 3px 8px;
                border-radius: 4px;
                font-size: 0.75rem;
                font-weight: bold;
            }
            .course-complexity {
                margin-left: 1rem;
            }
        `;
        document.head.appendChild(style);
    }

    createSkillProgressBar(skill) {
        const skillName = skill.competency_name || 'N/A';
        const targetScore = skill.target_score || 0;

        return `
            <div style="margin-bottom: 1.25rem; padding: 1rem; background: rgba(255,255,255,0.05); border-radius: 8px; border-left: 3px solid #ffdd2d;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <span style="font-weight: 500;">${skillName}</span>
                    <span style="font-weight: bold; color: #ffdd2d;">${targetScore}%</span>
                </div>
                <div style="width: 100%; height: 10px; background: rgba(255,255,255,0.1); border-radius: 5px; overflow: hidden;">
                    <div style="width: ${targetScore}%; height: 100%; background: #ffdd2d; border-radius: 5px; transition: width 0.5s ease-in-out;"></div>
                </div>
            </div>
        `;
    }

    displayError(message) {
        this.competenciesContainer.innerHTML = `<div class="empty-state"><i class="fas fa-exclamation-triangle fa-3x mb-3" style="opacity: 0.3;"></i><p>${message}</p></div>`;
    }

    displayCoursesError(message) {
        this.coursesContainer.innerHTML = `<div class="empty-state"><i class="fas fa-graduation-cap fa-3x mb-3" style="opacity: 0.3;"></i><p>${message}</p></div>`;
    }
}
