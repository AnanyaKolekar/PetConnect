import express from 'express';
import asyncHandler from 'express-async-handler';

import Pet from '../models/Pet.js';
import User from '../models/User.js';
import protect, { requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Get all favorites for the logged-in adopter
// @route   GET /api/favorites
// @access  Private (adopter)
router.get(
  '/',
  protect,
  requireRole('adopter'),
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).populate({
      path: 'favorites',
      populate: {
        path: 'owner',
        select: 'name email',
      },
    });

    res.json(user?.favorites || []);
  })
);

// @desc    Add a pet to favorites
// @route   POST /api/favorites/:petId
// @access  Private (adopter)
router.post(
  '/:petId',
  protect,
  requireRole('adopter'),
  asyncHandler(async (req, res) => {
    const { petId } = req.params;

    const pet = await Pet.findById(petId);
    if (!pet) {
      res.status(404);
      throw new Error('Pet not found');
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    if (!user.favorites.some((favoriteId) => favoriteId.toString() === petId)) {
      user.favorites.push(petId);
      await user.save();
    }

    res.json({ message: 'Pet added to favorites', favorites: user.favorites });
  })
);

// @desc    Remove a pet from favorites
// @route   DELETE /api/favorites/:petId
// @access  Private (adopter)
router.delete(
  '/:petId',
  protect,
  requireRole('adopter'),
  asyncHandler(async (req, res) => {
    const { petId } = req.params;

    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }
    const updatedFavorites = user.favorites.filter((favoriteId) => favoriteId.toString() !== petId);

    user.favorites = updatedFavorites;
    await user.save();

    res.json({ message: 'Pet removed from favorites', favorites: user.favorites });
  })
);

export default router;


