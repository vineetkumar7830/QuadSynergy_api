import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ApplicationDocument = Application & Document;

@Schema({ timestamps: true })
export class Application {
  @Prop({ required: true })
  fullName: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  phoneNumber: string;

  @Prop({ required: true })
  currentLocation: string;

  @Prop({ required: true })
  positionProfile: string; // Dropdown

  @Prop({ required: true })
  experience: string;

  @Prop({ required: true })
  linkedinProfile: string;

  @Prop({ required: false })
  resume: string; // File path/URL

  @Prop({ required: true })
  professionalSummary: string;
}

export const ApplicationSchema = SchemaFactory.createForClass(Application);
