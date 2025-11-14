const { verifyToken } = require('../helpers/jwt');
const { User } = require('../models');

async function authentication(req, res, next) {
  try {
    // Ambil token dari header
    const { authorization } = req.headers;
    
    if (!authorization) {
      throw { name: 'Unauthorized', message: 'Please login first' };
    }
    
    const token = authorization.split(' ')[1];
    
    if (!token) {
      throw { name: 'Unauthorized', message: 'Invalid token format' };
    }
    
    // Verify token
    const payload = verifyToken(token);
    
    // Cari user
    const user = await User.findByPk(payload.id);
    
    if (!user) {
      throw { name: 'Unauthorized', message: 'User not found' };
    }
    
    // Simpan data user ke request
    req.user = {
      id: user.id,
      email: user.email,
      username: user.username
    };
    
    next();
  } catch (error) {
    next(error);
  }
}

module.exports = { authentication };