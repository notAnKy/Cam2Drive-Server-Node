const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const crypto = require('crypto'); // For generating reset token

class UserService {
  // Method to create a new user
  static async createUser(name, email, password) {
    try {
      // Check if the email already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Hash the password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      // Create and save the new user
      const user = new User({ name, email, password: hashedPassword });
      await user.save();
      
      return user;
    } catch (error) {
      console.error(error); // Log the error for debugging
      throw new Error('Error creating user: ' + error.message);
    }
  }
  

  // Method to authenticate a user
  static async authenticateUser(email, password) {
    try {
      // Find user by email
      const user = await User.findOne({ email });
      if (!user) {
        throw new Error('User not found');
      }

      // Compare the password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        throw new Error('Invalid credentials');
      }

      // Generate JWT token after successful authentication
      const token = jwt.sign(
        { userId: user._id, email: user.email },
        process.env.JWT_SECRET, // Make sure your JWT_SECRET is secure in your .env file
        { expiresIn: '1h' } // Token will expire in 1 hour
      );

      return { user, token }; // Return the user object and token
    } catch (error) {
      console.error(error); // Log the error for debugging
      throw new Error('Error authenticating user: ' + error.message);
    }
  }

  // Method to get user by email
  static async getUserByEmail(email) {
    try {
      const user = await User.findOne({ email });
      return user;
    } catch (error) {
      console.error(error);
      throw new Error('Error finding user by email');
    }
  }

  // Method to save the reset token and expiration
  static async saveResetToken(userId, resetToken, resetTokenExpiration) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // Save the reset token and expiration to the user's record
      user.resetToken = resetToken;
      user.resetTokenExpiration = resetTokenExpiration;
      await user.save();
    } catch (error) {
      console.error(error);
      throw new Error('Error saving reset token');
    }
  }

  // Method to get user by reset token
  static async getUserByResetToken(resetToken) {
    try {
      const user = await User.findOne({ resetToken });
      return user;
    } catch (error) {
      console.error(error);
      throw new Error('Error finding user by reset token');
    }
  }

  // Method to update the user's password
  static async updatePassword(userId, newPassword) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // Hash the new password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      // Update the password
      user.password = hashedPassword;
      await user.save();
    } catch (error) {
      console.error(error);
      throw new Error('Error updating password');
    }
  }

  // Method to clear the reset token after password reset
  static async clearResetToken(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      // Clear the reset token and expiration
      user.resetToken = undefined;
      user.resetTokenExpiration = undefined;
      await user.save();
    } catch (error) {
      console.error(error);
      throw new Error('Error clearing reset token');
    }
  }
}

module.exports = UserService;
