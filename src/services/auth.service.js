import User from '../models/User.js';

export const createUser = async (userData) => {
  try {
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    const user = new User(userData);
    return await user.save();
  } catch (error) {
    throw error;
  }
};

export const findUserByEmail = async (email) => {
  try {
    return await User.findOne({ email });
  } catch (error) {
    throw error;
  }
};

export const validatePassword = async (user, candidatePassword) => {
  try {
    return await user.comparePassword(candidatePassword);
  } catch (error) {
    throw error;
  }
};

export const addAddressToUser = async (userId, addressData) => {
  try {
    const user = await User.findByIdAndUpdate(
      userId,
      { $push: { addresses: addressData } },
      { new: true, runValidators: true }
    );

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  } catch (error) {
    throw error;
  }
};