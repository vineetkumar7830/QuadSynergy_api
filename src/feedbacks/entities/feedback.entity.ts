import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type FeedbackDocument = Feedback & Document;

@Schema({ timestamps: true })
export class Feedback {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  companyName: string;

  @Prop({ required: true })
  phoneNumber: string;

  @Prop({ required: true })
  serviceUsed: string; // Dropdown

  @Prop({ required: true })
  feedbackCategory: string; // Dropdown

  @Prop({ required: true, min: 1, max: 5 })
  rating: number;

  @Prop({ required: true })
  experienceSummary: string;

  @Prop({ required: true, enum: ['yes', 'maybe', 'no'] })
  recommendation: string;
}

export const FeedbackSchema = SchemaFactory.createForClass(Feedback);
