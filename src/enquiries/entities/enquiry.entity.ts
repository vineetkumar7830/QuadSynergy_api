import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EnquiryDocument = Enquiry & Document;

@Schema({ timestamps: true })
export class Enquiry {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  phoneNumber: string;

  @Prop({ required: true })
  companyName: string;

  @Prop({ required: true })
  serviceRequired: string; // Dropdown

  @Prop({ required: true })
  message: string;
}

export const EnquirySchema = SchemaFactory.createForClass(Enquiry);
