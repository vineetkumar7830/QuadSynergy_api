import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EnquiriesService } from './enquiries.service';
import { CreateEnquiryDto } from './dto/create-enquiry.dto';
import { UpdateEnquiryDto } from './dto/update-enquiry.dto';

@Controller('enquiries')
export class EnquiriesController {
  constructor(private readonly enquiriesService: EnquiriesService) {}

  @Post()
  async create(@Body() createEnquiryDto: CreateEnquiryDto) {
    const data = await this.enquiriesService.create(createEnquiryDto);
    return {
      success: true,
      message: 'Enquiry submitted successfully',
      data,
    };
  }

  async findAll() {
    const data = await this.enquiriesService.findAll();
    return {
      success: true,
      message: 'Enquiries retrieved successfully',
      data,
    };
  }

  async findOne(@Param('id') id: string) {
    const data = await this.enquiriesService.findOne(id);
    return {
      success: true,
      message: 'Enquiry retrieved successfully',
      data,
    };
  }

  async update(@Param('id') id: string, @Body() updateEnquiryDto: UpdateEnquiryDto) {
    const data = await this.enquiriesService.update(id, updateEnquiryDto);
    return {
      success: true,
      message: 'Enquiry updated successfully',
      data,
    };
  }

  async remove(@Param('id') id: string) {
    const data = await this.enquiriesService.remove(id);
    return {
      success: true,
      message: 'Enquiry deleted successfully',
      data,
    };
  }
}
