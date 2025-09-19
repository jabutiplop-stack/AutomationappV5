import express from 'express';
import { validateContact } from '../middleware/validation';

const router = express.Router();

// Contact form submission
router.post('/', validateContact, async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Integrate with CRM system
    
    console.log('Contact form submission:', {
      name,
      email,
      message,
      timestamp: new Date().toISOString()
    });

    // For demo purposes, we'll just log and return success
    res.json({ 
      message: 'Contact form submitted successfully',
      data: { name, email }
    });

  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;