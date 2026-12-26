import mongoose, { Schema, Document } from 'mongoose';

export interface IGalleryImage extends Document {
  title: string;
  imageUrl: string;
  category: 'campus' | 'classrooms' | 'events' | 'sports' | 'students';
  createdAt: Date;
  updatedAt: Date;
}

const GalleryImageSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['campus', 'classrooms', 'events', 'sports', 'students'],
      default: 'campus',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IGalleryImage>('GalleryImage', GalleryImageSchema);
