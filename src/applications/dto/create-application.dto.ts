import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateApplicationDto {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsString()
  @IsNotEmpty()
  currentLocation: string;

  @IsString()
  @IsNotEmpty()
  positionProfile: string;

  @IsString()
  @IsNotEmpty()
  experience: string;

  @IsString()
  @IsNotEmpty()
  linkedinProfile: string;

  @IsString()
  @IsOptional()
  resume: string;

  @IsString()
  @IsNotEmpty()
  professionalSummary: string;
}
