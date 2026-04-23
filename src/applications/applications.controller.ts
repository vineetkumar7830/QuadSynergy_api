import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('applications')
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('resume', {
    storage: diskStorage({
      destination: './uploads/resumes',
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, `${file.fieldname}-${uniqueSuffix}${extname(file.originalname)}`);
      },
    }),
  }))
  async create(
    @Body() createApplicationDto: CreateApplicationDto,
    @UploadedFile() file: Express.Multer.File
  ) {
    if (file) {
      createApplicationDto.resume = file.path;
    }
    const data = await this.applicationsService.create(createApplicationDto);
    return {
      success: true,
      message: 'Application submitted successfully',
      data,
    };
  }

  async findAll() {
    const data = await this.applicationsService.findAll();
    return {
      success: true,
      message: 'Applications retrieved successfully',
      data,
    };
  }

  async findOne(@Param('id') id: string) {
    const data = await this.applicationsService.findOne(id);
    return {
      success: true,
      message: 'Application retrieved successfully',
      data,
    };
  }

  async update(@Param('id') id: string, @Body() updateApplicationDto: UpdateApplicationDto) {
    const data = await this.applicationsService.update(id, updateApplicationDto);
    return {
      success: true,
      message: 'Application updated successfully',
      data,
    };
  }

  async remove(@Param('id') id: string) {
    const data = await this.applicationsService.remove(id);
    return {
      success: true,
      message: 'Application deleted successfully',
      data,
    };
  }
}
