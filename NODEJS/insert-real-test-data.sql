-- Вставка тестовых данных в реальную схему Supabase
-- Таблица users уже существует с правильной схемой

-- 1. Создаем тестовых пользователей
INSERT INTO users (id, email, full_name, activation_code, status) VALUES 
('550e8400-e29b-41d4-a716-446655440004', 'test@example.com', 'Test User', 'TEST123', 'invited'),
('550e8400-e29b-41d4-a716-446655440005', 'employee@company.com', 'Employee User', 'EMP456', 'invited'),
('550e8400-e29b-41d4-a716-446655440006', 'developer@company.com', 'Developer User', 'DEV789', 'invited')
ON CONFLICT (activation_code) DO NOTHING;

-- 2. Создаем тестовые роли (если таблица job_roles существует)
INSERT INTO job_roles (id, title, description, role_type, skills) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 'Frontend Developer', 'Разработка пользовательского интерфейса', 'ROLE', '{"skills": ["JavaScript", "React", "HTML", "CSS"]}'),
('550e8400-e29b-41d4-a716-446655440002', 'Backend Developer', 'Разработка серверной части', 'ROLE', '{"skills": ["Java", "Spring Boot", "PostgreSQL"]}'),
('550e8400-e29b-41d4-a716-446655440003', 'Full Stack Developer', 'Полноценная разработка', 'ROLE', '{"skills": ["JavaScript", "React", "Node.js"]}')
ON CONFLICT (id) DO NOTHING;

-- 3. Создаем тестовые профили (если таблица profiles существует)
INSERT INTO profiles (user_id, id_key, profile_data, gmail) VALUES 
('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', '{}', 'test@example.com'),
('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', '{}', 'employee@company.com'),
('550e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440006', '{}', 'developer@company.com')
ON CONFLICT (user_id) DO NOTHING;

-- Проверяем данные
SELECT 'Users:' as table_name, count(*) as count FROM users
UNION ALL
SELECT 'Job Roles:', count(*) FROM job_roles
UNION ALL
SELECT 'Profiles:', count(*) FROM profiles;

-- Показываем тестовых пользователей
SELECT 'Test Users:' as info;
SELECT id, email, full_name, activation_code, status FROM users WHERE activation_code IN ('TEST123', 'EMP456', 'DEV789');
