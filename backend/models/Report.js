import mongoose from 'mongoose'

const reportSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 1000,
    },
    location: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 150,
    },
    date: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },
    type: {
      type: String,
      required: true,
      enum: ['Lost', 'Found'],
    },
    contact: {
      type: String,
      required: true,
      match: /^\d{10}$/,
    },
  },
  { timestamps: true, strict: 'throw' },
)

const Report = mongoose.model('Report', reportSchema)

export default Report
