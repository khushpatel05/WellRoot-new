import mongoose from 'mongoose';

const personalizationSchema = new mongoose.Schema(
  {
    planId: {
      type: String,
      required: true,
      trim: true,
    },
    planTitle: {
      type: String,
      required: true,
      trim: true,
    },
    ageGroup: {
      type: String,
      required: true,
      enum: ['toddlers', 'children', 'teenagers', 'adults'],
    },
    startDate: {
      type: Date,
      required: true,
    },
    goalFocus: {
      type: String,
      required: true,
      trim: true,
    },
    activityWindow: {
      type: String,
      required: true,
      trim: true,
    },
    mealStructure: {
      type: String,
      required: true,
      trim: true,
    },
    nonNegotiables: {
      type: String,
      default: '',
      trim: true,
    },
    coachingPreferences: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  { timestamps: true }
);

const Personalization =
  mongoose.models.Personalization || mongoose.model('Personalization', personalizationSchema);

export default Personalization;


