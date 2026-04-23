import { Controller, Get, Post, Body } from '@nestjs/common';
import { FeedbacksService } from './feedbacks.service';
import { CreateFeedbackDto } from './dto/create-feedback.dto';

@Controller('feedbacks')
export class FeedbacksController {
  constructor(private readonly feedbacksService: FeedbacksService) {}

  @Post()
  async create(@Body() createFeedbackDto: CreateFeedbackDto) {
    const data = await this.feedbacksService.create(createFeedbackDto);
    return {
      success: true,
      message: 'Feedback submitted successfully. Thank you!',
      data,
    };
  }

  @Get()
  async findAll() {
    const data = await this.feedbacksService.findAll();
    return {
      success: true,
      message: 'Feedbacks retrieved successfully',
      data,
    };
  }
}
