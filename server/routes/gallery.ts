import express from 'express';
import GalleryImage from '../models/GalleryImage';

const router = express.Router();

// Create new gallery image
router.post('/', async (req, res) => {
  try {
    const { title, imageUrl, category } = req.body;

    // Validate required fields
    if (!title || !imageUrl || !category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Create new gallery image
    const galleryImage = new GalleryImage({
      title,
      imageUrl,
      category,
    });

    await galleryImage.save();

    res.status(201).json({
      success: true,
      message: 'Gallery image added successfully',
      data: galleryImage,
    });
  } catch (error: any) {
    console.error('Gallery creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding gallery image',
      error: error.message,
    });
  }
});

// Get all gallery images
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    let query = {};
    
    if (category && category !== 'all') {
      query = { category };
    }
    
    const images = await GalleryImage.find(query).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: images.length,
      data: images,
    });
  } catch (error: any) {
    console.error('Get gallery error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching gallery images',
      error: error.message,
    });
  }
});

// Get single gallery image
router.get('/:id', async (req, res) => {
  try {
    const image = await GalleryImage.findById(req.params.id);
    if (!image) {
      return res.status(404).json({
        success: false,
        message: 'Gallery image not found',
      });
    }
    res.status(200).json({
      success: true,
      data: image,
    });
  } catch (error: any) {
    console.error('Get gallery image error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching gallery image',
      error: error.message,
    });
  }
});

// Update gallery image
router.put('/:id', async (req, res) => {
  try {
    const { title, category } = req.body;
    const image = await GalleryImage.findByIdAndUpdate(
      req.params.id,
      { title, category },
      { new: true, runValidators: true }
    );
    if (!image) {
      return res.status(404).json({
        success: false,
        message: 'Gallery image not found',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Gallery image updated successfully',
      data: image,
    });
  } catch (error: any) {
    console.error('Update gallery error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating gallery image',
      error: error.message,
    });
  }
});

// Delete gallery image
router.delete('/:id', async (req, res) => {
  try {
    const image = await GalleryImage.findByIdAndDelete(req.params.id);
    if (!image) {
      return res.status(404).json({
        success: false,
        message: 'Gallery image not found',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Gallery image deleted successfully',
    });
  } catch (error: any) {
    console.error('Delete gallery error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting gallery image',
      error: error.message,
    });
  }
});

export default router;
