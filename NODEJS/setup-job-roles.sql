-- Create job_roles table
CREATE TABLE IF NOT EXISTS job_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  role_type TEXT NOT NULL CHECK (role_type IN ('ROLE', 'VACANCY', 'TEMPLATE')),
  title TEXT NOT NULL,
  description TEXT,
  requirements JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_job_roles_company_id ON job_roles(company_id);
CREATE INDEX IF NOT EXISTS idx_job_roles_role_type ON job_roles(role_type);

-- Insert sample job roles
INSERT INTO job_roles (title, description, role_type, requirements) VALUES
('Frontend Developer', 'Разработка пользовательского интерфейса с использованием современных технологий', 'ROLE', '{"skills": ["JavaScript", "React", "HTML", "CSS"], "experience": "2+ years", "education": "Bachelor degree"}'),
('Backend Developer', 'Разработка серверной части приложений и API', 'ROLE', '{"skills": ["Java", "Spring Boot", "PostgreSQL", "REST API"], "experience": "3+ years", "education": "Bachelor degree"}'),
('Full Stack Developer', 'Полноценная разработка веб-приложений', 'ROLE', '{"skills": ["JavaScript", "React", "Node.js", "PostgreSQL"], "experience": "3+ years", "education": "Bachelor degree"}'),
('DevOps Engineer', 'Настройка и поддержка инфраструктуры', 'ROLE', '{"skills": ["Docker", "Kubernetes", "AWS", "CI/CD"], "experience": "2+ years", "education": "Bachelor degree"}'),
('Data Scientist', 'Анализ данных и машинное обучение', 'ROLE', '{"skills": ["Python", "Machine Learning", "SQL", "Statistics"], "experience": "2+ years", "education": "Master degree"}'),
('Product Manager', 'Управление продуктом и планирование', 'ROLE', '{"skills": ["Project Management", "Analytics", "Communication", "Strategy"], "experience": "3+ years", "education": "Bachelor degree"}'),
('UI/UX Designer', 'Дизайн пользовательского интерфейса', 'ROLE', '{"skills": ["Figma", "Adobe Creative Suite", "User Research", "Prototyping"], "experience": "2+ years", "education": "Bachelor degree"}'),
('QA Engineer', 'Тестирование и обеспечение качества', 'ROLE', '{"skills": ["Manual Testing", "Automated Testing", "Selenium", "Test Planning"], "experience": "2+ years", "education": "Bachelor degree"}'),
('Team Lead', 'Руководство командой разработки', 'ROLE', '{"skills": ["Leadership", "Technical Skills", "Project Management", "Mentoring"], "experience": "5+ years", "education": "Bachelor degree"}'),
('Senior Developer', 'Старший разработчик с экспертизой', 'ROLE', '{"skills": ["Advanced Programming", "Architecture", "Code Review", "Mentoring"], "experience": "5+ years", "education": "Bachelor degree"}');
