import mongoose from 'mongoose';
import { FEEDBACK_TYPE, FEEDBACK_CHANNEL, FEEDBACK_STATUS } from '../utils/constants.js';

const feedbackSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
    },
    type: {
      type: String,
      enum: Object.values(FEEDBACK_TYPE),
      required: true,
    },
    channel: {
      type: String,
      enum: Object.values(FEEDBACK_CHANNEL),
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    status: {
      type: String,
      enum: Object.values(FEEDBACK_STATUS),
      default: FEEDBACK_STATUS.OPEN,
    },
    handler: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

feedbackSchema.index({ customer: 1 });
feedbackSchema.index({ order: 1 });
feedbackSchema.index({ handler: 1 });
feedbackSchema.index({ status: 1 });
feedbackSchema.index({ type: 1 });

const Feedback = mongoose.model('Feedback', feedbackSchema);

export default Feedback;

