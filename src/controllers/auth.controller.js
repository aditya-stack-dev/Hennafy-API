import * as userService from '../services/userService.js';
import { createJwtToken } from '../utils/jwt.js';
import asyncHandler from '../middlewares/asyncHandler.js'; 
import { SuccessResponse } from '../utils/successResponse.js';



export const registerUser = asyncHandler(async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const newUser = await userService.createUser({ name, email, password });
    const token = createJwtToken({ userId: newUser._id, email: newUser.email });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: { _id: newUser._id, name: newUser.name, email: newUser.email },
        token
      }
    });

    return res.status(201).json(new SuccessResponse(201, { user: newUser, token }, "User registered successfully"));
  } catch (error) {
    next(error);
  }
});

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await userService.findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isPasswordValid = await userService.validatePassword(user, password);
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = createJwtToken({ userId: user._id, email: user.email });

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: { _id: user._id, name: user.name, email: user.email },
        token
      }
    });
  } catch (error) {
    next(error);
  }
};

export const addAddress = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const addressData = req.body;

    const updatedUser = await userService.addAddressToUser(userId, addressData);

    res.status(200).json({
      success: true,
      message: 'Address added successfully',
      data: {
        addresses: updatedUser.addresses
      }
    });
  } catch (error) {
    next(error);
  }
};