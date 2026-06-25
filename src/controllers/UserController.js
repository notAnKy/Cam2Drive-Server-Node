const UserService = require('../services/UserService');
const { sendResetEmail } = require('../services/emailService');
const crypto = require('crypto'); // For generating a reset token
const { validationResult } = require('express-validator'); // Optional: for validation of email

class UserController {
  // Create a new user
  static async create(req, res) {
    const { name, email, password } = req.body;
    try {
      const user = await UserService.createUser(name, email, password);
      res.status(201).json({ message: 'User created successfully', user });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Authenticate user
  static async authenticate(req, res) {
    const { email, password } = req.body;
    try {
      const { user, token } = await UserService.authenticateUser(email, password);
      res.status(200).json({
        message: 'User authenticated successfully',
        user,
        token, // Send the token in the response
      });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Logout user
  static logout(_, res) {
    try {
      // Clear the cookie or session
      res.clearCookie('token'); // Clear the token cookie
      res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error logging out' });
    }
  }

  // Forgot password - Generate reset token and send email
  static async forgotPassword(req, res) {
    const { email } = req.body;
    try {
      // Check if the email exists
      const user = await UserService.getUserByEmail(email);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Generate a reset token
      const resetToken = crypto.randomBytes(20).toString('hex');
      const resetTokenExpiration = Date.now() + 3600000; // 1 hour expiration

      // Save the reset token and expiration (you can save it in the database)
      await UserService.saveResetToken(user.id, resetToken, resetTokenExpiration);

      // Send reset email with the token
      await sendResetEmail(email, resetToken);

      res.status(200).json({ message: 'Password reset email sent successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error sending password reset email' });
    }
  }

  // Reset password - Validate token and update password
  static async resetPassword(req, res) {
    const { resetToken, newPassword } = req.body;

    try {
      // Find user by reset token
      const user = await UserService.getUserByResetToken(resetToken);
      if (!user) {
        return res.status(400).json({ message: 'Invalid or expired reset token' });
      }

      // Check if token is expired
      const resetTokenExpiration = user.resetTokenExpiration;
      if (Date.now() > resetTokenExpiration) {
        return res.status(400).json({ message: 'Reset token has expired' });
      }

      // Update the user's password
      await UserService.updatePassword(user.id, newPassword);

      // Clear the reset token (optional, to prevent reusing the same token)
      await UserService.clearResetToken(user.id);

      res.status(200).json({ message: 'Password has been reset successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error resetting password' });
    }
  }
}

module.exports = UserController;
