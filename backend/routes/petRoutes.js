import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import asyncHandler from 'express-async-handler';
import multer from 'multer';
import fs from 'fs';

import Pet from '../models/Pet.js';
import protect, { requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.join(__dirname, '..', 'uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadsDir);
  },
  filename(req, file, cb) {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

const upload = multer({ storage });

// @desc    Get all pets
// @route   GET /api/pets
// @access  Public
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const query = {};

    const { owner, status, size, minPrice, maxPrice, search } = req.query;

    if (owner) {
      query.owner = owner;
    }

    if (status) {
      query.status = status;
    }

    if (size) {
      const normalizedSize = size.toLowerCase();
      if (['small', 'medium', 'large'].includes(normalizedSize)) {
        query.size = normalizedSize;
      }
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) {
        const min = Number(minPrice);
        if (!Number.isNaN(min)) {
          query.price.$gte = min;
        }
      }
      if (maxPrice) {
        const max = Number(maxPrice);
        if (!Number.isNaN(max)) {
          query.price.$lte = max;
        }
      }
      if (Object.keys(query.price).length === 0) {
        delete query.price;
      }
    }

    if (search) {
      const regex = new RegExp(search, 'i');
      query.$or = [
        { name: regex },
        { breed: regex },
        { type: regex },
      ];
    }

    const pets = await Pet.find(query).populate('owner', 'name email');
    res.json(pets);
  })
);

// @desc    Create a pet
// @route   POST /api/pets
// @access  Private
router.post(
  '/',
  protect,
  requireRole('seller', 'admin'),
  upload.single('image'),
  asyncHandler(async (req, res) => {
    const { name, type, breed, age, gender, description, status, price, location, size } = req.body;

    const normalizedSize =
      size && ['small', 'medium', 'large'].includes(size.toLowerCase()) ? size.toLowerCase() : undefined;

    const pet = new Pet({
      name,
      type,
      breed,
      age,
      gender,
      description,
      status,
      price,
      location,
      size: normalizedSize,
      owner: req.user._id,
      image: req.file ? `/uploads/${req.file.filename}` : '',
    });

    const createdPet = await pet.save();
    res.status(201).json(createdPet);
  })
);

// @desc    Get single pet by ID
// @route   GET /api/pets/:id
// @access  Public
router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const pet = await Pet.findById(req.params.id).populate('owner', 'name email');

    if (!pet) {
      res.status(404);
      throw new Error('Pet not found');
    }

    res.json(pet);
  })
);

// @desc    Delete a pet
// @route   DELETE /api/pets/:id
// @access  Private
router.delete(
  '/:id',
  protect,
  requireRole('seller'),
  asyncHandler(async (req, res) => {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      res.status(404);
      throw new Error('Pet not found');
    }

    if (!pet.owner || pet.owner.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to delete this pet');
    }

    // Remove stored image if exists
    if (pet.image) {
      const relativePath = pet.image.startsWith('/') ? pet.image.slice(1) : pet.image;
      const imagePath = path.join(__dirname, '..', relativePath);
      fs.unlink(imagePath, () => {});
    }

    await pet.deleteOne();
    res.json({ message: 'Pet deleted successfully' });
  })
);

export default router;

