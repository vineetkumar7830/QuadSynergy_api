import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { Feedback, FeedbackDocument } from './entities/feedback.entity';

@Injectable()
export class FeedbacksService {
  constructor(
    @InjectModel(Feedback.name)
    private feedbackModel: Model<FeedbackDocument>,
    private mailerService: MailerService,
    private configService: ConfigService,
  ) {}

  async create(createFeedbackDto: CreateFeedbackDto): Promise<Feedback> {
    const createdFeedback = new this.feedbackModel(createFeedbackDto);
    const savedFeedback = await createdFeedback.save();

    // Send Email Notification
    try {
      await this.mailerService.sendMail({
        to: this.configService.get('CONTACT_RECEIVER_EMAIL'),
        subject: `🌟 New Customer Feedback: ${savedFeedback.name} [${savedFeedback.rating}/5] 🌟`,
        template: './premium-feedback-report',
        context: savedFeedback.toObject(),
      });
    } catch (error) {
      console.error('Feedback email sending failed:', error);
    }

    return savedFeedback;
  }

  async findAll(): Promise<Feedback[]> {
    return this.feedbackModel.find().sort({ createdAt: -1 }).exec();
  }
}
