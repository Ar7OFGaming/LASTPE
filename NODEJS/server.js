const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const companyRoutes = require('./routes/company');
const fileRoutes = require('./routes/files');
const webhookRoutes = require('./routes/webhooks');
const healthRoutes = require('./routes/health');
const jobRoleRoutes = require('./routes/job-roles');

const app = express();
const PORT = process.env.PORT || 8052;

// Security middleware - отключаем CSP для демо
app.use(helmet({
  contentSecurityPolicy: false
}));
app.use(compression());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// CORS configuration - разрешаем все для фронтенда
app.use(cors({
  origin: ['http://localhost:8089', 'http://localhost:3000', 'http://127.0.0.1:8089'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Logging
app.use(morgan('combined'));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files - используем фронтенд из Java проекта
const path = require('path');
app.use('/css', express.static(path.join(__dirname, '../src/main/resources/static/css')));
app.use('/js', express.static(path.join(__dirname, '../src/main/resources/static/js')));
app.use('/static', express.static(path.join(__dirname, '../src/main/resources/static')));

// HTML страницы
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../src/main/resources/templates/index.html'));
});

app.get('/profile', (req, res) => {
  res.sendFile(path.join(__dirname, '../src/main/resources/templates/profile.html'));
});

app.get('/company', (req, res) => {
  res.sendFile(path.join(__dirname, '../src/main/resources/templates/company.html'));
});

// Test route for role display
app.get('/test-role', (req, res) => {
  res.sendFile(path.join(__dirname, 'test-role-display.html'));
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/profile', profileRoutes); // Дублирующий маршрут для совместимости
app.use('/api/company', companyRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/webhooks', webhookRoutes);
app.use('/api/health', healthRoutes);
app.use('/api/job-roles', jobRoleRoutes);

// API info endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'Evalyze Node.js Backend API',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString(),
    endpoints: {
      auth: '/api/auth',
      profile: '/api/profile',
      files: '/api/files',
      webhooks: '/api/webhooks',
      company: '/api/company',
      health: '/api/health'
    }
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`,
    timestamp: new Date().toISOString()
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    timestamp: new Date().toISOString(),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Evalyze Node.js Backend running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}/api`);
});

module.exports = app;
