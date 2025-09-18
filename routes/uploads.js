const express = require('express');
const { body, validationResult } = require('express-validator');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

// Helper function to validate base64 image
const validateBase64Image = (base64String, maxSizeMB = 5) => {
  if (!base64String) return { valid: false, error: 'No image provided' };
  
  // Check if it's a valid base64 string
  const base64Regex = /^data:image\/(jpeg|jpg|png|gif|webp);base64,/;
  if (!base64Regex.test(base64String)) {
    return { valid: false, error: 'Invalid base64 image format' };
  }
  
  // Calculate size in MB
  const sizeInBytes = (base64String.length * 3) / 4;
  const sizeInMB = sizeInBytes / (1024 * 1024);
  
  if (sizeInMB > maxSizeMB) {
    return { valid: false, error: `Image size exceeds ${maxSizeMB}MB limit` };
  }
  
  return { valid: true };
};

// Helper function to validate base64 PDF
const validateBase64PDF = (base64String, maxSizeMB = 10) => {
  if (!base64String) return { valid: false, error: 'No PDF provided' };
  
  // Check if it's a valid base64 PDF string
  const base64Regex = /^data:application\/pdf;base64,/;
  if (!base64Regex.test(base64String)) {
    return { valid: false, error: 'Invalid base64 PDF format' };
  }
  
  // Calculate size in MB
  const sizeInBytes = (base64String.length * 3) / 4;
  const sizeInMB = sizeInBytes / (1024 * 1024);
  
  if (sizeInMB > maxSizeMB) {
    return { valid: false, error: `PDF size exceeds ${maxSizeMB}MB limit` };
  }
  
  return { valid: true };
};

// Upload passport image (base64)
router.post('/passport', [
  body('image').notEmpty().withMessage('Image is required')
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

    const { image } = req.body;
    
    // Validate base64 image
    const validation = validateBase64Image(image, 10); // 10MB max for passport
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.error
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Passport uploaded',
      data: {
        image: image // Return the base64 string
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Failed to upload passport' });
  }
});

// Upload profile picture (base64)
router.post('/profile', [
  body('image').notEmpty().withMessage('Image is required')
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

    const { image } = req.body;
    
    // Validate base64 image
    const validation = validateBase64Image(image, 5); // 5MB max for profile
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.error
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Profile picture uploaded',
      data: {
        image: image // Return the base64 string
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Failed to upload profile picture' });
  }
});

// Upload organization logo (base64)
router.post('/logo', [
  body('image').notEmpty().withMessage('Image is required')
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

    const { image } = req.body;
    
    // Validate base64 image
    const validation = validateBase64Image(image, 2); // 2MB max for logo
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.error
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Logo uploaded',
      data: {
        image: image // Return the base64 string
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Failed to upload logo' });
  }
});

// Upload sponsorship certificate (base64 PDF)
router.post('/certificate', [
  body('pdf').notEmpty().withMessage('PDF is required')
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

    const { pdf } = req.body;
    
    // Validate base64 PDF
    const validation = validateBase64PDF(pdf, 15); // 15MB max for certificate
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.error
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Certificate uploaded',
      data: {
        pdf: pdf // Return the base64 string
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Failed to upload certificate' });
  }
});

module.exports = router;