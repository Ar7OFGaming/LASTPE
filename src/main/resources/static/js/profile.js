// Profile Panel JavaScript

function getCurrentUserEmail() {
    try {
        const userString = localStorage.getItem('user');
        if (userString) {
            const userData = JSON.parse(userString);
            return userData.email || userData.username;
        }
    } catch (e) {
    }
    return null;
}

class ProfilePanel {
    constructor() {
        this.currentProfile = null;
        this.generatedAchievements = [];
        this.init();
    }

    init() {
        // Сначала загружаем профиль, который затем вызовет рендеринг графиков
        this.loadCurrentUserProfile();
    }

    async loadCurrentUserProfile() {
        const email = getCurrentUserEmail();
        if (!email) {
            return;
        }

        const storedProfile = localStorage.getItem('profile');
        if (storedProfile) {
            try {
                this.currentProfile = JSON.parse(storedProfile);
                this.displayProfile();
                localStorage.removeItem('profile'); 
                return;
            } catch (e) {
                console.error("Ошибка парсинга профиля из localStorage", e);
            }
        }

        try {
            const response = await fetch(`/api/profiles/search?email=${encodeURIComponent(email)}`);
            if (!response.ok) {
                 if (response.status === 404) {
                    console.warn(`Профиль для ${email} не найден на сервере.`);
                    return;
                }
                throw new Error(`Ошибка сервера: ${response.status}`);
            }
            this.currentProfile = await response.json();
            this.displayProfile();
        } catch (error) {
            console.error('Error loading profile:', error);
        }
    }

    displayProfile() {
        if (!this.currentProfile) return;

        const userString = localStorage.getItem('user');
        const user = userString ? JSON.parse(userString) : null;

        const displayName = user?.fullName || this.currentProfile.employeeName || 'N/A';
        const email = this.currentProfile.employeeEmail || user?.email || 'N/A';

        const employeeInfoEl = document.getElementById('employeeInfo');
        if (employeeInfoEl) {
            employeeInfoEl.textContent = `${displayName}`;
        }
        
        this.displaySelectedRole();
        this.renderDashboard();
    }
    
    analyzeSnapshotsForAchievements(snapshots) {
        if (!snapshots || snapshots.length < 2) {
            return;
        }

        // Sort snapshots by date, most recent first
        snapshots.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

        const latestSnap = snapshots[0];
        const previousSnap = snapshots[1];

        const previousSkills = new Map((previousSnap.skills || []).map(s => [s.skill_name, s.display_score]));
        
        this.generatedAchievements = [];

        (latestSnap.skills || []).forEach(skill => {
            const previousScore = previousSkills.get(skill.skill_name);
            if (previousScore !== undefined && skill.display_score > previousScore) {
                this.generatedAchievements.push({
                    icon: 'star',
                    title: `Поздравляем, вы повысили компетенции по "${skill.skill_name}"!`,
                    date: new Date(latestSnap.timestamp).toLocaleDateString('ru-RU'),
                    isNew: true // Custom flag
                });
            }
        });
    }

    renderAchievements() {
        const container = document.getElementById('achievementsFeed');
        if (!container) return;
        
        const profileData = this.currentProfile?.profileData || {};
        const existingAchievements = profileData.achievements || profileData.development_history || [];
        
        const allAchievements = [...(this.generatedAchievements || []), ...existingAchievements];

        if (!allAchievements || allAchievements.length === 0) {
            const demoAchievements = [
                { icon: 'trophy', title: 'Первый анализ профиля', date: new Date().toLocaleDateString('ru-RU') },
                { icon: 'chart-line', title: 'Прогресс в навыках', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toLocaleDateString('ru-RU') },
                { icon: 'star', title: 'Новая компетенция', date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toLocaleDateString('ru-RU') }
            ];
            
            container.innerHTML = demoAchievements.map(achievement => `
                <div class="achievement-item">
                    <div class="achievement-icon"><i class="fas fa-${achievement.icon}"></i></div>
                    <div class="achievement-content">
                        <div class="achievement-title">${achievement.title}</div>
                        <div class="achievement-date">${achievement.date}</div>
                    </div>
                </div>
            `).join('');
            return;
        }
        
        container.innerHTML = allAchievements.slice(0, 10).map(achievement => {
            const icon = achievement.icon || (achievement.type === 'badge' ? 'trophy' : 'check-circle');
            const date = achievement.date ? (typeof achievement.date === 'string' ? achievement.date : new Date(achievement.date).toLocaleDateString('ru-RU')) : 'Недавно';
            const title = achievement.title || 'Достижение';
            const itemClass = achievement.isNew ? 'achievement-item new-achievement' : 'achievement-item';

            return `
                <div class="${itemClass}">
                    <div class="achievement-icon"><i class="fas fa-${icon}"></i></div>
                    <div class="achievement-content">
                        <div class="achievement-title">${title}</div>
                        <div class="achievement-date">${date}</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    displaySelectedRole() {
        const roleContainer = document.getElementById('selectedRoleContainer');
        if (!roleContainer) return;

        const profile = this.currentProfile;
        if (profile && profile.selectedRole) {
            roleContainer.style.display = 'block';
            document.getElementById('roleName').textContent = profile.selectedRole.name;
            document.getElementById('roleDescription').textContent = profile.selectedRole.description;
        } else {
            roleContainer.style.display = 'none';
        }
    }
    
    renderDashboard() {
        if (!this.currentProfile) {
            setTimeout(() => this.renderDashboard(), 100);
            return;
        }
        
        const profileData = this.currentProfile.profileData || {};
        
        if (typeof Chart === 'undefined') {
            setTimeout(() => this.renderDashboard(), 100);
            return;
        }
        
        const dateInterval = document.getElementById('dateIntervalSelect')?.value || 'all';
        this.renderDynamicsChart(profileData, dateInterval).catch(console.error);
        this.setupDateIntervalHandler();
        this.renderGrowthRadarChart(profileData);
    }
    
    setupDateIntervalHandler() {
        const dateIntervalSelect = document.getElementById('dateIntervalSelect');
        if (dateIntervalSelect && !dateIntervalSelect.hasAttribute('data-listener-added')) {
            dateIntervalSelect.setAttribute('data-listener-added', 'true');
            dateIntervalSelect.addEventListener('change', (e) => {
                const selectedInterval = e.target.value;
                const profileData = this.currentProfile?.profileData || {};
                this.renderDynamicsChart(profileData, selectedInterval);
            });
        }
    }
    
    async renderDynamicsChart(profileData, dateInterval = 'all') {
        const canvas = document.getElementById('dynamicsChart');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                console.error('Токен аутентификации не найден.');
                this.renderDynamicsChartDemo(canvas, ctx, dateInterval);
                return;
            }

            const response = await fetch('/api/profiles/snapshots', {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!response.ok) throw new Error('Failed to fetch snapshots');

            const data = await response.json();
            let snapshots = data.snapshots || [];

            if (snapshots.length === 0) {
                if (window.dynamicsChartInstance) window.dynamicsChartInstance.destroy();
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
                ctx.font = '16px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('Недостаточно данных для построения графика', canvas.width / 2, canvas.height / 2);
                return;
            }

            if (dateInterval !== 'all') {
                const now = new Date();
                let startDate = new Date();
                switch(dateInterval) {
                    case 'week': startDate.setDate(now.getDate() - 7); break;
                    case 'month': startDate.setMonth(now.getMonth() - 1); break;
                    case '3months': startDate.setMonth(now.getMonth() - 3); break;
                    case '6months': startDate.setMonth(now.getMonth() - 6); break;
                    case 'year': startDate.setFullYear(now.getFullYear() - 1); break;
                }
                snapshots = snapshots.filter(s => new Date(s.timestamp) >= startDate);
            }

            const skillMap = new Map();
            const timestamps = [...new Set(snapshots.map(s => new Date(s.timestamp).toLocaleDateString('ru-RU')))].sort((a, b) => new Date(a.split('.').reverse().join('-')) - new Date(b.split('.').reverse().join('-')));
            const timestampIndexMap = new Map(timestamps.map((ts, i) => [ts, i]));

            snapshots.forEach(snapshot => {
                (snapshot.skills || []).forEach(skill => {
                    if (!skillMap.has(skill.skill_name)) {
                        skillMap.set(skill.skill_name, new Array(timestamps.length).fill(null));
                    }
                });
            });

            snapshots.forEach(snapshot => {
                const timestampStr = new Date(snapshot.timestamp).toLocaleDateString('ru-RU');
                const timestampIndex = timestampIndexMap.get(timestampStr);
                if (timestampIndex !== undefined) {
                    (snapshot.skills || []).forEach(skill => {
                        if (skillMap.has(skill.skill_name)) {
                            skillMap.get(skill.skill_name)[timestampIndex] = skill.display_score;
                        }
                    });
                }
            });

            const datasets = [];
            const colors = [
                { border: 'rgba(255, 221, 45, 1)', fill: 'rgba(255, 221, 45, 0.15)' },
                { border: 'rgba(255, 165, 0, 1)', fill: 'rgba(255, 165, 0, 0.15)' },
                { border: 'rgba(118, 75, 162, 1)', fill: 'rgba(118, 75, 162, 0.15)' },
                { border: 'rgba(54, 162, 235, 1)', fill: 'rgba(54, 162, 235, 0.15)' },
                { border: 'rgba(75, 192, 192, 1)', fill: 'rgba(75, 192, 192, 0.15)' },
                { border: 'rgba(255, 99, 132, 1)', fill: 'rgba(255, 99, 132, 0.15)' }
            ];
            let colorIndex = 0;

            for (const [skillName, values] of skillMap.entries()) {
                if (colorIndex >= 6) break;
                datasets.push({
                    label: skillName,
                    data: values,
                    borderColor: colors[colorIndex].border,
                    backgroundColor: colors[colorIndex].fill,
                    tension: 0.5,
                    fill: true,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    borderWidth: 3
                });
                colorIndex++;
            }

            if (datasets.length === 0) {
                this.renderDynamicsChartDemo(canvas, ctx, dateInterval);
                return;
            }

            if (window.dynamicsChartInstance) window.dynamicsChartInstance.destroy();

            window.dynamicsChartInstance = new Chart(ctx, {
                type: 'line',
                data: { labels: timestamps, datasets: datasets },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { 
                        legend: { 
                            display: true, 
                            position: 'right',
                            labels: { color: 'white' } 
                        } 
                    },
                    scales: {
                        y: { beginAtZero: true, max: 100, ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } },
                        x: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } }
                    }
                }
            });

        } catch (error) {
            console.error('Ошибка при загрузке данных для графика:', error);
            this.renderDynamicsChartDemo(canvas, ctx, dateInterval);
        }
        
        // Analyze snapshots for new achievements and re-render the feed
        this.analyzeSnapshotsForAchievements(snapshots);
        this.renderAchievements();
    }

    renderDynamicsChartDemo(canvas, ctx, dateInterval = 'all') {
        let labels = [];
        let series1Data = [], series2Data = [], series3Data = [];
        const now = new Date();
        let startDate = new Date();
        
        switch(dateInterval) {
            case 'week':
                startDate.setDate(now.getDate() - 7);
                for (let d = new Date(startDate); d <= now; d.setDate(d.getDate() + 1)) {
                    labels.push(d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' }));
                }
                break;
            default:
                labels = ['Неделя 1', 'Неделя 2', 'Неделя 3', 'Неделя 4'];
                break;
        }
        series1Data = labels.map(() => 45 + Math.random() * 20);
        series2Data = labels.map(() => 50 + Math.random() * 20);
        series3Data = labels.map(() => 30 + Math.random() * 30);
        
        if (window.dynamicsChartInstance) window.dynamicsChartInstance.destroy();
        
        window.dynamicsChartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    { label: 'Навык 1', data: series1Data, borderColor: 'rgba(255, 221, 45, 1)', backgroundColor: 'rgba(255, 221, 45, 0.15)', tension: 0.4, fill: true },
                    { label: 'Навык 2', data: series2Data, borderColor: 'rgba(255, 165, 0, 1)', backgroundColor: 'rgba(255, 165, 0, 0.15)', tension: 0.4, fill: true },
                    { label: 'Навык 3', data: series3Data, borderColor: 'rgba(118, 75, 162, 1)', backgroundColor: 'rgba(118, 75, 162, 0.15)', tension: 0.4, fill: true }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { labels: { color: 'white' } } },
                scales: {
                    y: { beginAtZero: true, max: 100, ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } },
                    x: { ticks: { color: 'white' }, grid: { color: 'rgba(255,255,255,0.1)' } }
                }
            }
        });
    }
    
    renderGrowthRadarChart(profileData) {
        const canvas = document.getElementById('growthRadarChart');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Улучшенный плагин для отрисовки полигональных зон
        const radarZonesPlugin = {
            id: 'radarZones',
            beforeDatasetsDraw: (chart) => {
                const { ctx, scales: { r } } = chart;
                if (!r || !chart.data.labels) return;

                const pointCount = chart.data.labels.length;
                if (pointCount < 3) return;

                const { xCenter, yCenter } = r;

                const zones = [
                    { value: 100, color: 'rgba(255, 0, 0, 0.2)', label: 'Экспертное владение' },
                    { value: 80, color: 'rgba(255, 165, 0, 0.2)', label: 'Уверенное владение' },
                    { value: 40, color: 'rgba(0, 255, 0, 0.2)', label: 'Зона роста' }
                ];

                ctx.save();
                
                zones.forEach(zone => {
                    ctx.fillStyle = zone.color;
                    ctx.beginPath();
                    const firstPoint = r.getPointPositionForValue(0, zone.value);
                    ctx.moveTo(firstPoint.x, firstPoint.y);
                    for (let i = 1; i < pointCount; i++) {
                        const point = r.getPointPositionForValue(i, zone.value);
                        ctx.lineTo(point.x, point.y);
                    }
                    ctx.closePath();
                    ctx.fill();
                });

                // Добавляем текст и квадратики сбоку
                const legendXStart = chart.chartArea.right + 10; // Сдвигаем левее
                const squareSize = 10;
                const textOffset = 15;
                const verticalSpacing = 20; // Фиксированное расстояние

                ctx.font = 'bold 11px Inter';
                ctx.textAlign = 'left';
                ctx.textBaseline = 'middle';

                zones.forEach((zone, index) => {
                    const yPos = yCenter - r.getDistanceFromCenterForValue(85 - (index * 30));
                    
                    // Рисуем цветной квадратик
                    ctx.fillStyle = zone.color;
                    ctx.fillRect(legendXStart, yPos - squareSize / 2, squareSize, squareSize);

                    // Рисуем текст
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                    ctx.fillText(zone.label, legendXStart + textOffset, yPos);
                });
                
                ctx.restore();
            }
        };
        
        const allSkills = [...(profileData.hard_skills || []), ...(profileData.meta_skills || [])];
        
        let labels = ['Коммуникация', 'Лидерство', 'Тех. навыки', 'Креативность', 'Аналитика'];
        let data = [75, 80, 85, 70, 90];
        
        if (allSkills.length > 0) {
            const topSkills = allSkills.sort((a, b) => (b.mastery_score || b.display_score || 0) - (a.mastery_score || a.display_score || 0)).slice(0, 5);
            labels = topSkills.map(s => (s.skill_name || s.name).substring(0, 15));
            data = topSkills.map(s => s.mastery_score || s.display_score || 0);
        }
        
        if (window.growthRadarChartInstance) window.growthRadarChartInstance.destroy();
        
        window.growthRadarChartInstance = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Уровень компетенций',
                    data: data,
                    borderColor: 'rgba(255, 221, 45, 1)',
                    backgroundColor: 'rgba(255, 221, 45, 0.2)',
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(255, 221, 45, 1)'
                }]
            },
            plugins: [radarZonesPlugin],
            options: {
                layout: {
                    padding: {
                        right: 150
                    }
                },
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { labels: { color: 'white' } } },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: { 
                            display: false,
                            stepSize: 20 
                        },
                        grid: { color: 'rgba(255, 255, 255, 0.15)' },
                        pointLabels: { color: 'white', font: { size: 12 } },
                        angleLines: { color: 'rgba(255, 255, 255, 0.1)' }
                    }
                }
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    if (!window.profilePanel) {
        window.profilePanel = new ProfilePanel();
    }
});