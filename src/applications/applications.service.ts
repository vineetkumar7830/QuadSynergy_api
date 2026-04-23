import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { Application, ApplicationDocument } from './entities/application.entity';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectModel(Application.name)
    private applicationModel: Model<ApplicationDocument>,
    private mailerService: MailerService,
    private configService: ConfigService,
  ) {}

  async create(createApplicationDto: CreateApplicationDto): Promise<Application> {
    const createdApplication = new this.applicationModel(createApplicationDto);
    const savedApplication = await createdApplication.save();

    const resumeUrl = savedApplication.resume 
      ? `${this.configService.get('SERVER_BASE_URL')}/${savedApplication.resume.replace(/\\/g, '/')}`
      : null;

    // Send Email Report
    try {
      await this.mailerService.sendMail({
        to: this.configService.get('CONTACT_RECEIVER_EMAIL'),
        subject: `✨ New Premium Application: ${savedApplication.fullName} ✨`,
        template: './premium-application-report',
        context: {
          ...savedApplication.toObject(),
          resume: resumeUrl
        },
      });
    } catch (error) {
      console.error('Email sending failed:', error);
    }

    return savedApplication;
  }

  async findAll(): Promise<Application[]> {
    return this.applicationModel.find().exec();
  }

  async findOne(id: string): Promise<Application | null> {
    return this.applicationModel.findById(id).exec();
  }

  async update(id: string, updateApplicationDto: UpdateApplicationDto): Promise<Application | null> {
    return this.applicationModel
      .findByIdAndUpdate(id, updateApplicationDto, { new: true })
      .exec();
  }

  async remove(id: string): Promise<Application | null> {
    return this.applicationModel.findByIdAndDelete(id).exec();
  }
}
