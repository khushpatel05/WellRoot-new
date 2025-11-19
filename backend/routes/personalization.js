import express from 'express';
import { body, validationResult } from 'express-validator';
import Personalization from '../models/Personalization.js';

const router = express.Router();

// Test route to verify the endpoint is working
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Personalization API is working',
    endpoint: '/api/personalizations',
  });
});

router.post(
  '/',
  [
    body('planId').trim().notEmpty().withMessage('Plan ID is required'),
    body('planTitle').trim().notEmpty().withMessage('Plan title is required'),
    body('ageGroup')
      .isIn(['toddlers', 'children', 'teenagers', 'adults'])
      .withMessage('Invalid age group'),
    body('startDate').isISO8601().withMessage('Start date must be a valid date'),
    body('goalFocus').trim().notEmpty().withMessage('Primary focus is required'),
    body('activityWindow').trim().notEmpty().withMessage('Activity window is required'),
    body('mealStructure').trim().notEmpty().withMessage('Meal structure is required'),
    body('nonNegotiables').optional().isString().isLength({ max: 1000 }).withMessage('Too long'),
    body('coachingPreferences').optional().isArray().withMessage('Coaching preferences must be an array'),
    body('coachingPreferences.*')
      .optional()
      .isString()
      .isLength({ max: 200 })
      .withMessage('Each coaching preference must be a string'),
  ],
  async (req, res) => {
    try {
      console.log('Personalization POST request received:', req.body);
      
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        console.log('Validation errors:', errors.array());
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array(),
        });
      }

      const {
        planId,
        planTitle,
        ageGroup,
        startDate,
        goalFocus,
        activityWindow,
        mealStructure,
        nonNegotiables,
        coachingPreferences = [],
      } = req.body;

      const personalization = await Personalization.create({
        planId,
        planTitle,
        ageGroup,
        startDate: new Date(startDate),
        goalFocus,
        activityWindow,
        mealStructure,
        nonNegotiables,
        coachingPreferences,
      });

      res.status(201).json({
        success: true,
        message: 'Personalization saved successfully',
        data: {
          personalization,
        },
      });
    } catch (error) {
      console.error('Personalization save error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to save personalization',
        error: error.message,
      });
    }
  }
);

export default router;


