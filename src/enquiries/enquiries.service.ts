import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { CreateEnquiryDto } from './dto/create-enquiry.dto';
import { UpdateEnquiryDto } from './dto/update-enquiry.dto';
import { Enquiry, EnquiryDocument } from './entities/enquiry.entity';

@Injectable()
export class EnquiriesService {
  constructor(
    @InjectModel(Enquiry.name) private enquiryModel: Model<EnquiryDocument>,
    private mailerService: MailerService,
    private configService: ConfigService,
  ) {}

  async create(createEnquiryDto: CreateEnquiryDto): Promise<Enquiry> {
    const createdEnquiry = new this.enquiryModel(createEnquiryDto);
    const savedEnquiry = await createdEnquiry.save();

    // Send Email Report
    try {
      await this.mailerService.sendMail({
        to: this.configService.get('CONTACT_RECEIVER_EMAIL'),
        subject: `🚀 New Business Enquiry: ${savedEnquiry.name} 🚀`,
        template: './premium-enquiry-report',
        context: savedEnquiry.toObject(),
      });
    } catch (error) {
      console.error('Email sending failed:', error);
    }

    return savedEnquiry;
  }

  async findAll(): Promise<Enquiry[]> {
    return this.enquiryModel.find().exec();
  }

  async findOne(id: string): Promise<Enquiry | null> {
    return this.enquiryModel.findById(id).exec();
  }

  async update(id: string, updateEnquiryDto: UpdateEnquiryDto): Promise<Enquiry | null> {
    return this.enquiryModel
      .findByIdAndUpdate(id, updateEnquiryDto, { new: true })
      .exec();
  }

  async remove(id: string): Promise<Enquiry | null> {
    return this.enquiryModel.findByIdAndDelete(id).exec();
  }
}
