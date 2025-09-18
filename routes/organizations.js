const express = require('express');
const { body, validationResult } = require('express-validator');
const Organization = require('../models/Organization');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(protect);

// @desc    Get organization details
// @route   GET /api/organizations/me
// @access  Private
router.get('/me', async (req, res) => {
  try {
    const organization = await Organization.findById(req.admin.organization._id);

    res.status(200).json({
      success: true,
      data: organization
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching organization'
    });
  }
});

// @desc    Update organization
// @route   PUT /api/organizations/me
// @access  Private
router.put('/me', [
  body('email').optional().isEmail().withMessage('Please provide a valid email'),
  body('website').optional().isURL().withMessage('Please provide a valid website URL')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const organization = await Organization.findByIdAndUpdate(
      req.admin.organization._id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      message: 'Organization updated successfully',
      data: organization
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating organization'
    });
  }
});

module.exports = router;
