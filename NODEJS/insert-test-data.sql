-- Вставка тестовых данных в Supabase

-- 1. Создаем тестовую компанию
INSERT INTO companies (id, name) VALUES 
('550e8400-e29b-41d4-a716-446655440000', 'Test Company')
ON CONFLICT (id) DO NOTHING;

-- 2. Создаем тестовые роли
INSERT INTO job_roles (id, title, description, role_type, requirements) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 'Frontend Developer', 'Разработка пользовательского интерфейса', 'ROLE', '{"skills": ["JavaScript", "React", "HTML", "CSS"]}'),
('550e8400-e29b-41d4-a716-446655440002', 'Backend Developer', 'Разработка серверной части', 'ROLE', '{"skills": ["Java", "Spring Boot", "PostgreSQL"]}'),
('550e8400-e29b-41d4-a716-446655440003', 'Full Stack Developer', 'Полноценная разработка', 'ROLE', '{"skills": ["JavaScript", "React", "Node.js"]}')
ON CONFLICT (id) DO NOTHING;

-- 3. Создаем тестовых пользователей
INSERT INTO users (id, email, full_name, activation_code, status) VALUES 
('550e8400-e29b-41d4-a716-446655440004', 'test@example.com', 'Test User', 'TEST123', 'invited'),
('550e8400-e29b-41d4-a716-446655440005', 'employee@company.com', 'Employee User', 'EMP456', 'invited'),
('550e8400-e29b-41d4-a716-446655440006', 'developer@company.com', 'Developer User', 'DEV789', 'invited')
ON CONFLICT (id) DO NOTHING;

-- 4. Создаем тестовые профили
INSERT INTO profiles (user_id, id_key, profile_data, gmail) VALUES 
('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', '{}', 'test@example.com'),
('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', '{}', 'employee@company.com'),
('550e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440006', '{}', 'developer@company.com')
ON CONFLICT (user_id) DO NOTHING;

-- Проверяем данные
SELECT 'Companies:' as table_name, count(*) as count FROM companies
UNION ALL
SELECT 'Job Roles:', count(*) FROM job_roles
UNION ALL
SELECT 'Users:', count(*) FROM users
UNION ALL
SELECT 'Profiles:', count(*) FROM profiles;
