import { IsEmail, IsEnum, IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';

export class CreateFeedbackDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  companyName: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  @IsString()
  @IsNotEmpty()
  serviceUsed: string;

  @IsString()
  @IsNotEmpty()
  feedbackCategory: string;

  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @IsString()
  @IsNotEmpty()
  experienceSummary: string;

  @IsEnum(['yes', 'maybe', 'no'])
  recommendation: string;
}
