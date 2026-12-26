import express from 'express';
import Admission from '../models/Admission';

const router = express.Router();

// Create new admission
router.post('/', async (req, res) => {
  try {
    const { name, fatherName, class: className, phone, email, address } = req.body;

    // Validate required fields
    if (!name || !fatherName || !className || !phone || !address) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Create new admission
    const admission = new Admission({
      name,
      fatherName,
      class: className,
      phone,
      email,
      address,
    });

    await admission.save();

    res.status(201).json({
      success: true,
      message: 'Admission application submitted successfully',
      data: admission,
    });
  } catch (error: any) {
    console.error('Admission creation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error submitting admission application',
      error: error.message,
    });
  }
});

// Get all admissions
router.get('/', async (req, res) => {
  try {
    const admissions = await Admission.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: admissions.length,
      data: admissions,
    });
  } catch (error: any) {
    console.error('Get admissions error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching admissions',
      error: error.message,
    });
  }
});

// Get single admission
router.get('/:id', async (req, res) => {
  try {
    const admission = await Admission.findById(req.params.id);
    if (!admission) {
      return res.status(404).json({
        success: false,
        message: 'Admission not found',
      });
    }
    res.status(200).json({
      success: true,
      data: admission,
    });
  } catch (error: any) {
    console.error('Get admission error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching admission',
      error: error.message,
    });
  }
});

// Update admission status
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const admission = await Admission.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!admission) {
      return res.status(404).json({
        success: false,
        message: 'Admission not found',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Admission updated successfully',
      data: admission,
    });
  } catch (error: any) {
    console.error('Update admission error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating admission',
      error: error.message,
    });
  }
});

// Delete admission
router.delete('/:id', async (req, res) => {
  try {
    const admission = await Admission.findByIdAndDelete(req.params.id);
    if (!admission) {
      return res.status(404).json({
        success: false,
        message: 'Admission not found',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Admission deleted successfully',
    });
  } catch (error: any) {
    console.error('Delete admission error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting admission',
      error: error.message,
    });
  }
});

export default router;
