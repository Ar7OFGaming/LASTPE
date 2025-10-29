const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '24h';

// Генерация токена (аналог Java JwtUtil.generateToken)
const generateToken = (payload) => {
  // Если передается объект с userId, email, role
  if (typeof payload === 'object' && payload.userId) {
    const tokenPayload = {
      sub: payload.email,  // subject (аналог setSubject в Java)
      userId: payload.userId,
      role: payload.role || 'EMPLOYEE',  // claim (аналог claim в Java)
      iat: Math.floor(Date.now() / 1000)  // issued at (аналог setIssuedAt в Java)
    };
    
    return jwt.sign(tokenPayload, JWT_SECRET, { 
      algorithm: 'HS256',
      expiresIn: JWT_EXPIRES_IN 
    });
  }
  
  // Если передается email и role (старый формат)
  const tokenPayload = {
    sub: payload.email || payload,  // subject (аналог setSubject в Java)
    role: payload.role || 'EMPLOYEE',  // claim (аналог claim в Java)
    iat: Math.floor(Date.now() / 1000)  // issued at (аналог setIssuedAt в Java)
  };
  
  return jwt.sign(tokenPayload, JWT_SECRET, { 
    algorithm: 'HS256',
    expiresIn: JWT_EXPIRES_IN 
  });
};

// Получение email из токена (аналог Java JwtUtil.getEmailFromToken)
const getEmailFromToken = (token) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded.sub;  // subject в JWT соответствует email
  } catch (error) {
    return null;
  }
};

// Получение роли из токена (аналог Java JwtUtil.getRoleFromToken)
const getRoleFromToken = (token) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded.role;
  } catch (error) {
    return null;
  }
};

// Проверка токена (аналог Java JwtUtil.validateToken)
const validateToken = (token) => {
  try {
    jwt.verify(token, JWT_SECRET);
    return true;
  } catch (error) {
    return false;
  }
};

// Проверка истечения токена (аналог Java JwtUtil.isTokenExpired)
const isTokenExpired = (token) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.exp < currentTime;
  } catch (error) {
    return true;
  }
};

// Verify JWT token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid token');
  }
};

// Extract token from Authorization header
const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
};

// Middleware для проверки токена (аналог Java JwtAuthenticationFilter)
const authenticateToken = (req, res, next) => {
  const token = extractToken(req);
  
  if (!token) {
    return res.status(401).json({ error: 'Токен доступа отсутствует' });
  }

  if (!validateToken(token) || isTokenExpired(token)) {
    return res.status(403).json({ error: 'Недействительный или истекший токен' });
  }

  const email = getEmailFromToken(token);
  const role = getRoleFromToken(token);
  const decoded = jwt.verify(token, JWT_SECRET);

  if (!email) {
    return res.status(403).json({ error: 'Недействительный токен' });
  }

  // Устанавливаем данные пользователя в запрос (аналог SecurityContextHolder в Java)
  req.user = {
    email: email,
    role: role,
    userId: decoded.userId || null
  };

  next();
};

// Optional authentication middleware
const optionalAuth = (req, res, next) => {
  const token = extractToken(req);
  
  if (token) {
    try {
      const decoded = verifyToken(token);
      req.user = decoded;
    } catch (error) {
      // Token is invalid, but we continue without user
      req.user = null;
    }
  } else {
    req.user = null;
  }
  
  next();
};

module.exports = {
  generateToken,
  getEmailFromToken,
  getRoleFromToken,
  validateToken,
  isTokenExpired,
  verifyToken,
  extractToken,
  authenticateToken,
  optionalAuth
};
