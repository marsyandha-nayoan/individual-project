const { User } = require('../models');
const { hashPassword, comparePassword } = require('../helpers/bcrypt');
const { signToken } = require('../helpers/jwt');
const { verifyGoogleToken } = require('../helpers/googleAuth');

class AuthController {
  static async register(req, res, next) {
    try {
      const { username, email, password } = req.body;
      
      if (!username || !email || !password) {
        throw { name: 'BadRequest', message: 'Username, email, and password are required' };
      }

      const user = await User.create({
        username,
        email,
        password
      });
      
      res.status(201).json({
        message: 'User registered successfully',
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
    } catch (error) {
      next(error);
    }
  }

  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        throw { name: 'BadRequest', message: 'Email and password are required' };
      }
      
      // Cari user
      const user = await User.findOne({ where: { email } });
      
      if (!user) {
        throw { name: 'Unauthorized', message: 'Invalid email or password' };
      }
      
      //kalo login tanpa password(lewat google)
      if (!user.password) {
        throw { name: 'Unauthorized', message: 'Please login with Google' };
      }
      
      const isValidPassword = comparePassword(password, user.password);
      
      if (!isValidPassword) {
        throw { name: 'Unauthorized', message: 'Invalid email or password' };
      }
      
      const token = signToken({
        id: user.id,
        email: user.email
      });
      
      res.status(200).json({
        message: 'Login successful',
        access_token: token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
    } catch (error) {
      next(error);
    }
  }
  
  static async googleLogin(req, res, next) {
    try {
      const { token } = req.body;
      
      if (!token) {
        throw { name: 'BadRequest', message: 'Google token is required' };
      }
      
      const googleData = await verifyGoogleToken(token);
      
      let user = await User.findOne({ where: { email: googleData.email } });
      
      if (!user) {
        user = await User.create({
          username: googleData.username,
          email: googleData.email,
          googleId: googleData.googleId,
          password: null
        });
      } else if (!user.googleId) {
        await user.update({ googleId: googleData.googleId });
      }
      
      const accessToken = signToken({
        id: user.id,
        email: user.email
      });
      
      res.status(200).json({
        message: 'Google login successful',
        access_token: accessToken,
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AuthController;